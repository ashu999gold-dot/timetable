import math
from datetime import datetime, timezone
import pandas as pd
import re
import json
import os
import subprocess
import sys
import argparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_JS = os.path.join(BASE_DIR, "courses.js")
OUTPUT_JSON = os.path.join(BASE_DIR, "public", "data", "timetable.json")

SEMESTER_CONFIG = [
    {
        "id": "sem1",
        "label": "Semester I (2026–27)",
        "version": "2026-27-SEM1",
        "candidates": [
            os.environ.get("SEM1_XLSX_PATH", ""),
            os.path.join(BASE_DIR, "timetable_sem1.xlsx"),
            os.path.join(BASE_DIR, "timetable.xlsx"),
            "D:/Downloads/Timetable, Sem-I, 2026-27 (1).xlsx"
        ]
    },
    {
        "id": "sem2",
        "label": "Semester II (2026–27)",
        "version": "2026-27-SEM2",
        "candidates": [
            os.environ.get("SEM2_XLSX_PATH", ""),
            os.path.join(BASE_DIR, "timetable_sem2.xlsx"),
            "D:/Downloads/Timetable, Sem-II, 2026-27 (2).xlsx",
            "D:/Downloads/Timetable, Sem-II, 2026-27.xlsx"
        ]
    }
]

STANDARD_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

def clean_str(val):
    if pd.isna(val) or val is None:
        return ""
    return str(val).strip()

def parse_time_range(time_str):
    time_str = clean_str(time_str).replace('–', '-').replace('—', '-')
    parts = time_str.split('-')
    if len(parts) != 2:
        return None, None
    def normalize_time(t):
        t = t.strip()
        if ':' not in t:
            return None
        h, m = t.split(':')
        return f"{int(h):02d}:{m.strip()}"
    try:
        start = normalize_time(parts[0])
        end = normalize_time(parts[1])
        return start, end
    except Exception:
        return None, None

def parse_slot_table(df_slots):
    slot_db = {}
    time_rows = []
    for idx, row in df_slots.iterrows():
        t_raw = clean_str(row.iloc[0]).replace('–', '-').replace('—', '-').strip()
        if not t_raw or '-' not in t_raw:
            continue
        start, end = parse_time_range(t_raw)
        if not start or not end:
            continue
        row_text = ' '.join(clean_str(row.iloc[c]) for c in range(1, min(len(row), 6)))
        is_break = 'lunch' in t_raw.lower() or 'lunch' in row_text.lower()
        row_slots = {}
        if not is_break:
            for i, day in enumerate(STANDARD_DAYS):
                if i + 1 < len(row):
                    val = clean_str(row.iloc[i + 1])
                    if val and val.lower() != 'nan':
                        codes = [c.strip() for c in re.split(r'[/,\s]+', val) if c.strip()]
                        if codes:
                            row_slots[day] = codes[0]
                        for code in codes:
                            slot_db[code] = {
                                "day": day,
                                "start": start,
                                "end": end,
                                "slot_code": code
                            }
        row_entry = {
            "label": f"{start} – {end}",
            "start": start,
            "end": end,
        }
        if is_break:
            row_entry["isBreak"] = True
        else:
            row_entry["slots"] = row_slots
        time_rows.append(row_entry)
    return slot_db, time_rows


def get_workbook_updated_at(path):
    """Return the latest git commit ISO timestamp for the Excel workbook, falling back to mtime."""
    if not path or not os.path.exists(path):
        return None
    try:
        res = subprocess.run(
            ["git", "log", "-1", "--format=%cI", "--", path],
            cwd=BASE_DIR,
            capture_output=True,
            text=True,
            timeout=5,
            check=False,
        )
        out = res.stdout.strip()
        if out:
            return out
    except Exception:
        pass
    try:
        return datetime.fromtimestamp(os.path.getmtime(path), tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        return None

def parse_courses_sheet(df_courses, slot_db):
    courses = []
    current_category = "General Courses"

    for idx, row in df_courses.iterrows():
        c_code = clean_str(row.get('Course Number'))
        c_name = clean_str(row.get('Course Name'))

        if not c_code and not c_name:
            continue

        # Check for category header rows (e.g. "First Year (2026)", "Preparatory Course", "Additional Courses")
        if any(h in c_code for h in ['Year', 'Programme', 'Course Number', 'Preparatory', 'Additional Courses', 'Viva Voce']):
            current_category = c_code
            continue

        # Skip invalid or empty course names
        if not c_name or c_name.lower() == 'nan':
            continue

        # Credit & LTP numbers
        def num_val(v):
            if pd.isna(v):
                return 0
            try:
                val = float(v)
                if math.isnan(val) or math.isinf(val):
                    return 0
                return int(val) if val.is_integer() else val
            except Exception:
                return 0

        L = num_val(row.get('L', 0))
        T = num_val(row.get('T', 0))
        P = num_val(row.get('P', 0))
        C = num_val(row.get('C', 0))

        # Instructor info
        instructor = clean_str(row.get('Name of the Instructors and Tutors', 'TBA'))
        if not instructor or instructor.lower() == 'nan':
            instructor = 'TBA'

        # Extract slots and venues
        slots = []
        for col_name, slot_type in [('Lecture', 'lecture'), ('Tutorial', 'tutorial'), ('Lab', 'lab')]:
            col_text = clean_str(row.get(col_name))
            if not col_text or col_text.lower() == 'nan':
                continue

            # Extract venue enclosed in parentheses
            venues = re.findall(r'\((.*?)\)', col_text)
            venue_text = ', '.join(v.strip() for v in venues if v.strip()).replace('\n', ' ') if venues else 'TBA'

            # Find matching slot codes
            tokens = re.split(r'[\s,\n\(\)]+', col_text)
            for tok in tokens:
                tok = tok.strip()
                if tok in slot_db:
                    s_info = slot_db[tok].copy()
                    s_info['slot_code'] = tok
                    s_info['type'] = slot_type
                    s_info['venue'] = venue_text
                    slots.append(s_info)

        # Check for non-standard evening slot (e.g. Monday & Wednesday 6:30 PM to 7:50 PM)
        lec_raw = clean_str(row.get('Lecture'))
        if not slots and ('PM' in lec_raw or 'pm' in lec_raw):
            venues = re.findall(r'\((.*?)\)', lec_raw)
            venue_text = venues[-1].strip() if venues else 'TBA'
            if 'Monday' in lec_raw:
                slots.append({'day': 'Monday', 'start': '18:30', 'end': '19:50', 'slot_code': 'EV1', 'type': 'lecture', 'venue': venue_text})
            if 'Wednesday' in lec_raw:
                slots.append({'day': 'Wednesday', 'start': '18:30', 'end': '19:50', 'slot_code': 'EV2', 'type': 'lecture', 'venue': venue_text})

        # Deduplicate slots for this course
        unique_slots = []
        seen_slot_keys = set()
        for s in slots:
            k = f"{s['day']}-{s['start']}-{s['slot_code']}-{s['type']}"
            if k not in seen_slot_keys:
                seen_slot_keys.add(k)
                unique_slots.append(s)

        # Department detection
        dept_match = re.match(r'^([A-Za-z]+)', c_code)
        dept = dept_match.group(1).upper() if dept_match else 'OTHER'

        # Academic Level
        num_match = re.search(r'(\d+)', c_code)
        course_num = int(num_match.group(1)) if num_match else 0
        if course_num < 200:
            level = '1st Year'
        elif course_num < 300:
            level = '2nd Year'
        elif course_num < 500:
            level = '3rd/4th Year'
        else:
            level = 'Postgraduate'

        courses.append({
            'code': c_code,
            'name': c_name,
            'dept': dept,
            'level': level,
            'category': current_category,
            'ltpc': f"{L}-{T}-{P}-{C}",
            'credits': C,
            'lecture_hrs': L,
            'tutorial_hrs': T,
            'lab_hrs': P,
            'instructor': instructor,
            'slots': unique_slots,
            'prereq': clean_str(row.get('Preferred Knowledge Equivalent to')),
            'remarks': clean_str(row.get('Remarks')),
            'minor': clean_str(row.get('Minor in')),
            'hss_bs': clean_str(row.get('HSS/BS elective')),
            'course_plan': clean_str(row.get('Link To Course Plan'))
        })

    # Deduplicate courses by code, prioritizing entries that have slots
    course_map = {}
    for c in courses:
        code = c['code']
        if code not in course_map:
            course_map[code] = c
        else:
            # If current has more slots or more details, replace
            if len(c['slots']) > len(course_map[code]['slots']):
                course_map[code] = c

    deduped = list(course_map.values())
    # Sort courses by code naturally
    deduped.sort(key=lambda x: x['code'])
    return deduped

def find_excel_file(candidates):
    for p in candidates:
        if p and os.path.exists(p):
            return p
    return None

def load_existing_semester_data(output_js_path):
    """Preserve existing parsed semester entries if one semester workbook is absent."""
    if not os.path.exists(output_js_path):
        return {}
    try:
        with open(output_js_path, "r", encoding="utf-8") as f:
            content = f.read()
        match = re.search(
            r"const\s+SEMESTER_DATA\s*=\s*(\{.*?\});\s*\n\s*const\s+DEFAULT_SEMESTER_ID",
            content,
            re.DOTALL,
        )
        if not match:
            return {}
        raw_json = match.group(1)
        # Normalize legacy literal NaN emitted by older runs into valid JSON 0
        raw_json = re.sub(r":\s*NaN\b", ": 0", raw_json)
        data = json.loads(raw_json)
        return data if isinstance(data, dict) else {}
    except Exception as exc:
        print(f"Warning: Could not read existing semester data from {output_js_path}: {exc}")
        return {}


def main():
    parser = argparse.ArgumentParser(description="IITGN Timetable Generator Excel Parser")
    parser.add_argument("--sem1", help="Path to Semester 1 Excel file", default=None)
    parser.add_argument("--sem2", help="Path to Semester 2 Excel file", default=None)
    parser.add_argument("--output", help="Path to output courses.js", default=OUTPUT_JS)
    parser.add_argument("--json-output", help="Path to output strict JSON dataset for Vite app", default=OUTPUT_JSON)
    args = parser.parse_args()

    existing_data = load_existing_semester_data(args.output)
    semester_data = {}

    for cfg in SEMESTER_CONFIG:
        path = None
        if cfg['id'] == 'sem1' and args.sem1:
            path = args.sem1
        elif cfg['id'] == 'sem2' and args.sem2:
            path = args.sem2
        else:
            path = find_excel_file(cfg['candidates'])

        if not path or not os.path.exists(path):
            if cfg['id'] in existing_data:
                print(
                    f"Warning: File not found for {cfg['label']}. "
                    f"Preserving existing {len(existing_data[cfg['id']].get('courses', []))} courses from {args.output}."
                )
                semester_data[cfg['id']] = existing_data[cfg['id']]
            else:
                print(f"Warning: File not found for {cfg['label']}. Checked candidates.")
            continue

        print(f"Processing {cfg['label']} from {path}...")
        xl = pd.ExcelFile(path)

        # 1. Parse slots
        slot_sheets = [s for s in xl.sheet_names if 'Time Slots' in s or 'Time slots' in s]
        if not slot_sheets:
            print(f"Error: No Time Slots sheet found in {path}")
            continue
        df_slots = xl.parse(slot_sheets[0])
        slot_db, time_rows = parse_slot_table(df_slots)
        print(f"  Loaded {len(slot_db)} slot codes across {len(time_rows)} time rows.")

        # 2. Parse courses
        course_sheets = [s for s in xl.sheet_names if any(k in s for k in ['Time table', 'Timetable', 'Courses'])]
        course_sheet_name = course_sheets[0] if course_sheets else xl.sheet_names[0]
        df_courses = xl.parse(course_sheet_name)

        courses = parse_courses_sheet(df_courses, slot_db)
        scheduled_count = len([c for c in courses if c['slots']])
        print(f"  Extracted {len(courses)} courses ({scheduled_count} with scheduled slots).")

        semester_data[cfg['id']] = {
            "id": cfg['id'],
            "label": cfg['label'],
            "version": cfg['version'],
            "sourceUpdatedAt": get_workbook_updated_at(path),
            "timeSlots": time_rows,
            "courses": courses
        }

    if not semester_data:
        raise RuntimeError("No semester timetable data could be parsed or preserved.")

    # Generate JavaScript file
    js_content = "/**\n * Official IIT Gandhinagar Semester Course Timetable Data\n * Extracted automatically with complete LTPC, venues, and slot mappings\n */\n\n"
    js_content += f"const SEMESTER_DATA = {json.dumps(semester_data, indent=2, allow_nan=False)};\n\n"
    # Default to current semester (Sem-II 2026-27 or Sem-I)
    default_sem = "sem2" if "sem2" in semester_data else next(iter(semester_data.keys()))
    updated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    js_content += f"const DEFAULT_SEMESTER_ID = '{default_sem}';\n"
    js_content += f"const SEMESTER_UPDATED_AT = '{updated_at}';\n"
    js_content += "const SEMESTER_VERSION = SEMESTER_DATA[DEFAULT_SEMESTER_ID]?.version || '2026-27';\n"
    js_content += "let SEMESTER_COURSES = SEMESTER_DATA[DEFAULT_SEMESTER_ID]?.courses || [];\n"

    with open(args.output, "w", encoding="utf-8") as f:
        f.write(js_content)

    print(f"\nSuccessfully generated {args.output} ({len(js_content)} characters)!")

    if args.json_output:
        os.makedirs(os.path.dirname(os.path.abspath(args.json_output)), exist_ok=True)
        payload = {
            "defaultSemesterId": default_sem,
            "updatedAt": updated_at,
            "semesters": semester_data,
        }
        with open(args.json_output, "w", encoding="utf-8") as f:
            json.dump(payload, f, indent=2, allow_nan=False)
        print(f"Successfully generated {args.json_output} ({os.path.getsize(args.json_output)} bytes)!")

if __name__ == "__main__":
    main()
