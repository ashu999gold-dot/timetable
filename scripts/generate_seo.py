#!/usr/bin/env python3
"""
Generate static, crawlable SEO artifacts for SlotSync IITGN directly from courses.js:
  1. courses.html  — Complete Semester I & II (2026–27) IITGN Course Catalogue
  2. sitemap.xml   — Valid XML sitemap with canonical URLs and accurate lastmod dates

Run manually or automatically from .github/workflows/sync-timetable.yml whenever courses.js updates.
"""

from __future__ import annotations

import html
import json
import os
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

BASE_URL = "https://timetable-sable-nine.vercel.app"
ROOT_DIR = Path(__file__).resolve().parent.parent
COURSES_JS = ROOT_DIR / "courses.js"
PUBLIC_DIR = ROOT_DIR / "public"
COURSES_HTML = PUBLIC_DIR / "courses.html"
SITEMAP_XML = PUBLIC_DIR / "sitemap.xml"


def parse_courses_js() -> tuple[dict, str]:
    raw = COURSES_JS.read_text(encoding="utf-8")

    match = re.search(r"const\s+SEMESTER_DATA\s*=\s*(\{.*?\n\});", raw, re.DOTALL)
    if not match:
        raise ValueError("Could not locate SEMESTER_DATA object in courses.js")
    semester_data = json.loads(match.group(1))

    updated_match = re.search(r"const\s+SEMESTER_UPDATED_AT\s*=\s*'([^']+)'", raw)
    if updated_match:
        updated_at = updated_match.group(1)
    else:
        updated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    return semester_data, updated_at


def iso_date_from_timestamp(ts: str) -> str:
    try:
        cleaned = ts.replace("Z", "+00:00")
        return datetime.fromisoformat(cleaned).strftime("%Y-%m-%d")
    except Exception:
        return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def file_lastmod(rel_paths: list[str], fallback_date: str) -> str:
    """Return the latest git commit date for the given files, falling back to mtime/dataset date."""
    dates: list[str] = []
    for rel in rel_paths:
        p = ROOT_DIR / rel
        if not p.exists():
            continue
        try:
            res = subprocess.run(
                ["git", "log", "-1", "--format=%cs", "--", rel],
                cwd=ROOT_DIR,
                capture_output=True,
                text=True,
                timeout=5,
                check=False,
            )
            out = res.stdout.strip()
            if re.fullmatch(r"\d{4}-\d{2}-\d{2}", out):
                dates.append(out)
                continue
        except Exception:
            pass
        dates.append(datetime.fromtimestamp(p.stat().st_mtime, tz=timezone.utc).strftime("%Y-%m-%d"))

    return max(dates) if dates else fallback_date


def format_slots(slots: list[dict]) -> str:
    if not slots:
        return "TBA"
    codes: list[str] = []
    seen = set()
    for s in slots:
        code = (s.get("slot_code") or "").strip()
        day = (s.get("day") or "")[:3]
        start = s.get("start") or ""
        end = s.get("end") or ""
        label = code if code else (f"{day} {start}–{end}" if day and start else "")
        if label and label not in seen:
            seen.add(label)
            codes.append(label)
    return ", ".join(codes) if codes else "TBA"


def format_venues(slots: list[dict]) -> str:
    venues: list[str] = []
    seen = set()
    for s in slots or []:
        v = (s.get("venue") or "").strip()
        if v and v.lower() != "nan" and v not in seen:
            seen.add(v)
            venues.append(v)
    return ", ".join(venues) if venues else "—"


def generate_courses_html(semester_data: dict, updated_at: str) -> str:
    updated_date = iso_date_from_timestamp(updated_at)

    ordered_sems = [sid for sid in ("sem2", "sem1") if sid in semester_data]
    for sid in semester_data:
        if sid not in ordered_sems:
            ordered_sems.append(sid)

    all_depts = sorted({
        (c.get("dept") or "OTHER").strip()
        for sid in ordered_sems
        for c in semester_data[sid].get("courses", [])
        if c.get("name")
    })

    sem_counts = {
        sid: len([c for c in semester_data[sid].get("courses", []) if c.get("name")])
        for sid in ordered_sems
    }
    total_courses = sum(sem_counts.values())

    dept_options_html = "\n".join(
        f'                        <option value="{html.escape(d)}">{html.escape(d)}</option>'
        for d in all_depts
    )

    tabs_html_parts = []
    for idx, sid in enumerate(ordered_sems):
        sem_label = semester_data[sid].get("label", sid.upper())
        short_label = sem_label.replace("Semester ", "Sem-").replace(" (2026–27)", "")
        is_active = idx == 0
        active_cls = " active" if is_active else ""
        pressed = "true" if is_active else "false"
        tabs_html_parts.append(
            f'                        <button type="button" class="catalogue-tab{active_cls}" data-sem-tab="{html.escape(sid)}" aria-pressed="{pressed}">{html.escape(short_label)} ({sem_counts[sid]})</button>'
        )
    tabs_html_parts.append(
        f'                        <button type="button" class="catalogue-tab" data-sem-tab="all" aria-pressed="false">Both ({total_courses})</button>'
    )
    tabs_html = "\n".join(tabs_html_parts)

    sections_html_parts = []
    for idx, sid in enumerate(ordered_sems):
        sem = semester_data[sid]
        sem_label = sem.get("label", sid.upper())
        courses = [c for c in sem.get("courses", []) if (c.get("name") or "").strip()]
        courses.sort(key=lambda c: ((c.get("code") or "ZZZ"), (c.get("name") or "")))

        rows = []
        for c in courses:
            code = (c.get("code") or "").strip()
            name = (c.get("name") or "").strip()
            dept = (c.get("dept") or "OTHER").strip()
            ltpc = (c.get("ltpc") or "—").strip()
            instructor = (c.get("instructor") or "TBA").strip() or "TBA"
            slots_text = format_slots(c.get("slots") or [])
            venue_text = format_venues(c.get("slots") or [])
            level = (c.get("level") or "").strip()
            search_blob = " ".join([code, name, dept, instructor, slots_text, venue_text, level]).lower()

            display_code = html.escape(code) if code else "—"
            plan_cell = (
                f'<a class="plan-link" href="/?sem={quote(sid)}&amp;courses={quote(code)}" '
                f'aria-label="Open {html.escape(code)} in SlotSync timetable planner">Plan</a>'
                if code
                else '<span aria-hidden="true">—</span>'
            )

            rows.append(
                f'                            <tr data-dept="{html.escape(dept)}" data-search="{html.escape(search_blob)}">\n'
                f'                                <td class="code-cell">{display_code}</td>\n'
                f'                                <td class="course-title-cell">{html.escape(name)}</td>\n'
                f'                                <td>{html.escape(dept)}</td>\n'
                f'                                <td class="time-col">{html.escape(ltpc)}</td>\n'
                f'                                <td class="slot-cell">{html.escape(slots_text)}</td>\n'
                f'                                <td>{html.escape(venue_text)}</td>\n'
                f'                                <td>{html.escape(instructor)}</td>\n'
                f'                                <td>{plan_cell}</td>\n'
                f'                            </tr>'
            )

        hidden_cls = " hidden-section" if idx > 0 else ""
        sections_html_parts.append(
            f"""            <section class="surface-card seo-card{hidden_cls}" data-sem-section="{html.escape(sid)}">
                <div class="section-title-row">
                    <h2>{html.escape(sem_label)} Course Offerings</h2>
                    <span class="active-sem-tag sem-visible-count">{len(courses)} courses</span>
                </div>
                <div class="table-scroll">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Course Name</th>
                                <th>Dept</th>
                                <th>L-T-P-C</th>
                                <th>Slots</th>
                                <th>Venue</th>
                                <th>Instructor</th>
                                <th>Timetable</th>
                            </tr>
                        </thead>
                        <tbody>
{chr(10).join(rows)}
                        </tbody>
                    </table>
                </div>
            </section>"""
        )

    sections_html = "\n\n".join(sections_html_parts)
    sem2_count = sem_counts.get("sem2", 0)
    sem1_count = sem_counts.get("sem1", 0)

    json_ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": f"{BASE_URL}/courses#page",
                "name": "IITGN Course Catalogue (2026–27) — SlotSync",
                "url": f"{BASE_URL}/courses",
                "inLanguage": "en-IN",
                "dateModified": updated_date,
                "description": (
                    f"Browse {total_courses} IIT Gandhinagar (IITGN) courses across Semester I ({sem1_count}) "
                    f"and Semester II ({sem2_count}) 2026–27 with A1–P2 slots, L-T-P-C credits, instructors, and venues."
                ),
                "isPartOf": {"@id": f"{BASE_URL}/#website"},
                "about": {
                    "@type": "CollegeOrUniversity",
                    "name": "Indian Institute of Technology Gandhinagar",
                    "alternateName": "IITGN",
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": f"{BASE_URL}/courses#breadcrumb",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Timetable Planner",
                        "item": f"{BASE_URL}/",
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Course Catalogue",
                        "item": f"{BASE_URL}/courses",
                    },
                ],
            },
        ],
    }

    return f"""<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IITGN Course Catalogue (2026–27) — Slots, Credits &amp; Venues | SlotSync</title>
    <meta name="description" content="Complete IIT Gandhinagar (IITGN) course catalogue for Semester I ({sem1_count}) and Semester II ({sem2_count}) 2026–27. Search course codes, instructors, L-T-P-C credits, A1–P2 slots, and venues.">
    <meta name="author" content="SlotSync IITGN">
    <meta name="theme-color" content="#0b0f17" media="(prefers-color-scheme: dark)">
    <meta name="theme-color" content="#f4f6fa" media="(prefers-color-scheme: light)">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <link rel="canonical" href="{BASE_URL}/courses">

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="SlotSync IITGN">
    <meta property="og:locale" content="en_IN">
    <meta property="og:title" content="IITGN Course Catalogue (2026–27) | SlotSync">
    <meta property="og:description" content="Browse {total_courses} IIT Gandhinagar courses across Semester I &amp; II (2026–27) with A1–P2 slot codes, L-T-P-C credits, instructors, and direct timetable links.">
    <meta property="og:url" content="{BASE_URL}/courses">
    <meta property="og:image" content="{BASE_URL}/og-image.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="SlotSync IITGN Course Catalogue 2026–27">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="{BASE_URL}/courses">
    <meta name="twitter:title" content="IITGN Course Catalogue (2026–27) | SlotSync">
    <meta name="twitter:description" content="Search {total_courses} IITGN courses with slots, venues, instructors, and L-T-P-C credits.">
    <meta name="twitter:image" content="{BASE_URL}/og-image.png">
    <meta name="twitter:image:alt" content="SlotSync IITGN Course Catalogue preview">

    <script type="application/ld+json">
{json.dumps(json_ld, indent=4, ensure_ascii=False)}
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22><rect width=%2232%22 height=%2232%22 rx=%228%22 fill=%22%232563eb%22/><path d=%22M8 10h16M8 16h10M8 22h14%22 stroke=%22%23fff%22 stroke-width=%222.5%22 stroke-linecap=%22round%22/></svg>">
    <link rel="stylesheet" href="legacy-style.css?v=3.2">
    <link rel="stylesheet" href="seo-pages.css?v=1.0">
</head>

<body data-theme="dark">
    <div class="seo-shell">
        <header class="seo-header">
            <a href="/" class="seo-brand-link">
                <span class="brand-mark" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="3"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                        <line x1="9" y1="4" x2="9" y2="22"/>
                        <line x1="15" y1="10" x2="15" y2="22"/>
                    </svg>
                </span>
                <span>
                    <span class="seo-brand-title">SlotSync</span>
                    <span class="seo-brand-sub">IIT Gandhinagar Timetable</span>
                </span>
            </a>

            <div class="seo-header-right">
                <nav class="seo-nav" aria-label="Primary navigation">
                    <a href="/">Planner</a>
                    <a href="/courses" aria-current="page">Courses</a>
                    <a href="/guide">Guide</a>
                    <a href="/faq">FAQ</a>
                </nav>
                <div class="theme-switcher" role="group" aria-label="Theme">
                    <button class="theme-btn active" data-theme="dark" title="Dark Slate" aria-label="Dark theme">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                    </button>
                    <button class="theme-btn" data-theme="light" title="Light" aria-label="Light theme">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                    </button>
                    <button class="theme-btn" data-theme="oled" title="OLED Black" aria-label="OLED black theme">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/></svg>
                    </button>
                </div>
            </div>
        </header>

        <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Timetable Planner</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Course Catalogue</span>
        </nav>

        <main>
            <section class="surface-card seo-hero">
                <h1>IITGN Course Catalogue (2026–27)</h1>
                <p>Explore the full list of Indian Institute of Technology Gandhinagar courses for Semester II and Semester I (2026–27), including <code>L-T-P-C</code> credits, <code>A1–P2</code> slots, venues, and instructors. Click <strong>Plan</strong> next to any course to load it directly into the SlotSync timetable builder.</p>
                <div class="hero-meta-row">
                    <span class="stat-pill">Sem-II: <strong>{sem2_count}</strong> courses</span>
                    <span class="stat-pill">Sem-I: <strong>{sem1_count}</strong> courses</span>
                    <span class="stat-pill">Departments: <strong>{len(all_depts)}</strong></span>
                    <span class="stat-pill">Dataset updated: <strong>{updated_date}</strong></span>
                </div>
                <div class="hero-cta-row">
                    <a href="/" class="cta-link primary">Open Timetable Planner</a>
                    <a href="/guide" class="cta-link secondary">View A1–P2 Slot Matrix</a>
                </div>
            </section>

            <section class="surface-card seo-card" aria-label="Filter courses">
                <div class="catalogue-controls">
                    <div class="catalogue-tabs" role="group" aria-label="Select semester">
{tabs_html}
                    </div>
                    <input type="search" id="catalogue-search" class="ui-input" placeholder="Search code, title, instructor, slot, or venue..." aria-label="Search course catalogue">
                    <select id="catalogue-dept" class="ui-input catalogue-select" aria-label="Filter by department">
                        <option value="all">All Depts</option>
{dept_options_html}
                    </select>
                </div>
                <p class="catalogue-count" id="catalogue-visible-count">Showing {sem2_count} courses</p>
            </section>

{sections_html}

            <section class="surface-card seo-card">
                <h2>Explore More</h2>
                <div class="related-links-grid">
                    <a href="/" class="related-link-card">
                        <strong>Timetable Planner</strong>
                        <span>Build a clash-free weekly grid and export to Google Calendar (.ics) or PNG.</span>
                    </a>
                    <a href="/guide" class="related-link-card">
                        <strong>Timetable Guide &amp; Slot Matrix</strong>
                        <span>Check exact IST timings for every A1–P2 slot and learn L-T-P-C credit rules.</span>
                    </a>
                    <a href="/faq" class="related-link-card">
                        <strong>Frequently Asked Questions</strong>
                        <span>Learn how SlotSync syncs updates, handles drafts, and protects your privacy.</span>
                    </a>
                </div>
            </section>
        </main>

        <footer class="app-footer">
            <nav class="footer-nav" aria-label="Site navigation">
                <a href="/">Timetable Planner</a>
                <a href="/courses">Course Catalogue</a>
                <a href="/guide">Timetable Guide</a>
                <a href="/faq">FAQ</a>
            </nav>
            <p>SlotSync IITGN &middot; Generated automatically from official timetable dataset ({updated_date})</p>
        </footer>
    </div>

    <script defer src="seo-pages.js?v=1.0"></script>
</body>

</html>
"""


def generate_sitemap_xml(updated_at: str) -> str:
    dataset_date = iso_date_from_timestamp(updated_at)

    entries = [
        ("/", file_lastmod(["index.html", "public/data/timetable.json", "src/App.tsx", "src/index.css"], dataset_date), "daily", "1.0"),
        ("/courses", max(dataset_date, file_lastmod(["public/courses.html", "courses.js", "public/seo-pages.css"], dataset_date)), "daily", "0.9"),
        ("/guide", file_lastmod(["public/guide.html", "public/seo-pages.css"], dataset_date), "monthly", "0.8"),
        ("/faq", file_lastmod(["public/faq.html", "public/seo-pages.css"], dataset_date), "monthly", "0.7"),
    ]

    urls_xml = "\n".join(
        f"""  <url>
    <loc>{BASE_URL}{path}</loc>
    <lastmod>{lastmod}</lastmod>
    <changefreq>{changefreq}</changefreq>
    <priority>{priority}</priority>
  </url>"""
        for path, lastmod, changefreq, priority in entries
    )

    return f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{urls_xml}
</urlset>
"""


def main() -> None:
    semester_data, updated_at = parse_courses_js()
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    COURSES_HTML.write_text(generate_courses_html(semester_data, updated_at), encoding="utf-8")
    SITEMAP_XML.write_text(generate_sitemap_xml(updated_at), encoding="utf-8")
    print(f"Generated {COURSES_HTML} and {SITEMAP_XML} (dataset timestamp: {updated_at})")


if __name__ == "__main__":
    main()
