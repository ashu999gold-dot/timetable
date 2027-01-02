import { describe, expect, it } from "vitest";
import { buildIcsContent, buildShareUrl } from "@/lib/exports";
import {
  SEM1_TIME_SLOTS,
  SEM2_OFFICIAL_TIME_SLOTS,
  STANDARD_TIME_SLOTS,
  analyzeSchedule,
  assignOverlapColumns,
  computeSlotGeometry,
  detectConflicts,
  findConflictResolutions,
  formatCompactVenue,
  getBaseTimeSlotsForSemester,
  getCourseQuarterTag,
  isLunchFreeDaily,
  pickPalette,
} from "@/lib/schedule-math";
import { getSafeHttpUrl, sanitizeColor } from "@/lib/security";
import type { Course, CustomEventItem, GridBlockEntry, SelectedCourse } from "@/types/timetable";

const makeCourse = (overrides: Partial<Course>): Course => ({
  code: "CS 201",
  name: "Data Structures",
  dept: "CS",
  level: "2nd Year",
  category: "Core",
  ltpc: "3-0-0-4",
  credits: 4,
  lecture_hrs: 3,
  tutorial_hrs: 0,
  lab_hrs: 0,
  instructor: "Faculty A",
  slots: [
    {
      day: "Monday",
      start: "08:30",
      end: "09:50",
      slot_code: "A1",
      type: "lecture",
      venue: "7/210",
    },
  ],
  prereq: "",
  remarks: "",
  minor: "",
  hss_bs: "",
  course_plan: "",
  ...overrides,
});

const select = (c: Course, idx = 0): SelectedCourse => ({
  ...c,
  palette: pickPalette(idx),
});

describe("security helpers", () => {
  it("allows only http/https URLs in getSafeHttpUrl", () => {
    expect(getSafeHttpUrl("https://iitgn.ac.in/syllabus.pdf")).toBe(
      "https://iitgn.ac.in/syllabus.pdf"
    );
    expect(getSafeHttpUrl("http://example.com/plan")).toBe("http://example.com/plan");
    expect(getSafeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(getSafeHttpUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(getSafeHttpUrl("CoursePlan_AdvCMP")).toBeNull();
    expect(getSafeHttpUrl("")).toBeNull();
  });

  it("rejects CSS injection in sanitizeColor", () => {
    expect(sanitizeColor("rgba(99, 102, 241, 0.85)")).toBe("rgba(99, 102, 241, 0.85)");
    expect(sanitizeColor("#3b82f6")).toBe("#3b82f6");
    expect(sanitizeColor("red; background-image: url(evil)")).toBe(
      "rgba(99, 102, 241, 0.85)"
    );
  });
});

describe("schedule math & geometry", () => {
  it("detects course-course and course-custom overlaps", () => {
    const c1 = select(makeCourse({ code: "CS 201" }), 0);
    const c2 = select(makeCourse({ code: "EE 201" }), 1);
    const evt: CustomEventItem = {
      id: "e1",
      title: "Gym",
      days: ["Monday"],
      start: "09:00",
      end: "10:00",
      color: "rgba(16, 185, 129, 0.85)",
    };

    const conflicts = detectConflicts([c1, c2], [evt]);
    expect(conflicts.some((c) => c.type === "course-course")).toBe(true);
    expect(conflicts.some((c) => c.type === "course-custom")).toBe(true);
  });

  it("suggests clash-free alternate section", () => {
    const c1 = makeCourse({ code: "ES 101 (E)" });
    const c1Alt = makeCourse({
      code: "ES 101 (H)",
      slots: [
        {
          day: "Tuesday",
          start: "10:00",
          end: "11:20",
          slot_code: "D1",
          type: "lecture",
          venue: "1/102",
        },
      ],
    });
    const blocker = makeCourse({ code: "MA 101" });

    const res = findConflictResolutions(
      "ES 101 (E)",
      [c1, c1Alt, blocker],
      [select(c1), select(blocker)],
      []
    );
    expect(res.sections.map((s) => s.code)).toEqual(["ES 101 (H)"]);
  });

  it("maps a 3-hour lab proportionally across afternoon rows", () => {
    const geom = computeSlotGeometry([...STANDARD_TIME_SLOTS]);
    const top = geom.timeToY("14:00", false);
    const singleEnd = geom.timeToY("15:20", true);
    const labEnd = geom.timeToY("16:50", true);
    expect(labEnd - top).toBeGreaterThan((singleEnd - top) * 1.8);
  });

  it("keeps non-overlapping blocks full-width and splits overlapping blocks", () => {
    const entries: GridBlockEntry[] = [
      {
        id: "1",
        codeOrTitle: "A",
        subtitle: "",
        start: "08:30",
        end: "09:50",
        venue: "",
        type: "lecture",
        isCustom: false,
        hasClash: true,
      },
      {
        id: "2",
        codeOrTitle: "B",
        subtitle: "",
        start: "09:00",
        end: "09:50",
        venue: "",
        type: "lecture",
        isCustom: false,
        hasClash: true,
      },
      {
        id: "3",
        codeOrTitle: "C",
        subtitle: "",
        start: "14:00",
        end: "15:20",
        venue: "",
        type: "lecture",
        isCustom: false,
        hasClash: false,
      },
    ];
    const positioned = assignOverlapColumns(entries);
    const byId = Object.fromEntries(positioned.map((p) => [p.entry.id, p]));
    expect(byId["1"].totalCols).toBe(2);
    expect(byId["2"].totalCols).toBe(2);
    expect(byId["3"].totalCols).toBe(1);
  });

  it("computes credits, free windows, and gaps accurately", () => {
    const c1 = select(makeCourse({ code: "CS 201", credits: 4 }));
    const c2 = select(
      makeCourse({
        code: "MA 201",
        credits: 4,
        slots: [
          {
            day: "Monday",
            start: "11:30",
            end: "12:50",
            slot_code: "F1",
            type: "lecture",
            venue: "1/101",
          },
        ],
      })
    );
    const analysis = analyzeSchedule([c1, c2], []);
    expect(analysis.hasSchedule).toBe(true);
    expect(analysis.metrics?.totalCredits).toBe(8);
    expect(analysis.metrics?.loadStatus).toBe("Underload");
    expect(analysis.studyBlocks?.length).toBeGreaterThanOrEqual(1);
  });

  it("supports shifted Sem-II (2026-27) afternoon slots and lunch break", () => {
    const sem2Lunch = SEM2_OFFICIAL_TIME_SLOTS.find((s) => s.isBreak);
    expect(sem2Lunch?.start).toBe("13:00");
    expect(sem2Lunch?.end).toBe("14:20");
    expect(SEM2_OFFICIAL_TIME_SLOTS[4].start).toBe("14:30");
    expect(SEM2_OFFICIAL_TIME_SLOTS[6].end).toBe("18:50");

    const legacyCourse = makeCourse({
      slots: [
        { day: "Monday", start: "14:00", end: "15:20", slot_code: "I1", type: "lecture", venue: "2/101" },
      ],
    });
    const shiftedCourse = makeCourse({
      slots: [
        { day: "Monday", start: "14:30", end: "15:50", slot_code: "I1", type: "lecture", venue: "2/101" },
      ],
    });
    expect(getBaseTimeSlotsForSemester("sem2", [legacyCourse])[4].start).toBe("14:00");
    expect(getBaseTimeSlotsForSemester("sem2", [shiftedCourse])[4].start).toBe("14:30");
    expect(getBaseTimeSlotsForSemester("sem1", [])[4].start).toBe(SEM1_TIME_SLOTS[4].start);
  });

  it("formats room aliases, multi-room counts, quarter tags, and lunch status", () => {
    expect(formatCompactVenue("Jayshree S Sheth Learning Theatre")).toBe("1/102");
    expect(formatCompactVenue("Surendra C Sheth Learning Theatre")).toBe("1/101");
    expect(formatCompactVenue("Jasubhai Auditorium")).toBe("2/101");
    expect(formatCompactVenue("7/101,7/102,7/103,7/104")).toBe("4 rooms");
    expect(getCourseQuarterTag({ name: "Numerical Methods (second half)", remarks: "" })).toBe("Q3–4");
    expect(getCourseQuarterTag({ name: "ODE (first half)", remarks: "" })).toBe("Q1–2");

    const freeCourse = select(makeCourse({ code: "ES 221" }));
    expect(isLunchFreeDaily([freeCourse], [], [...SEM2_OFFICIAL_TIME_SLOTS])).toBe(true);
    const lunchClash: CustomEventItem = {
      id: "l1",
      title: "Lunch meeting",
      days: ["Tuesday"],
      start: "13:15",
      end: "14:00",
      color: "#3b82f6",
    };
    expect(isLunchFreeDaily([freeCourse], [lunchClash], [...SEM2_OFFICIAL_TIME_SLOTS])).toBe(false);
  });
});

describe("exports", () => {
  it("generates valid RFC 5545 iCalendar output with Sem-II end date and holidays", () => {
    const c1 = select(makeCourse({ code: "CS 201" }));
    const q3 = select(
      makeCourse({
        code: "MA 203",
        name: "Numerical Methods (second half)",
        slots: [
          { day: "Monday", start: "14:30", end: "15:50", slot_code: "I1", type: "lecture", venue: "2/101" },
        ],
      })
    );
    const ics = buildIcsContent("sem2", [c1, q3], [], new Date("2027-01-02T00:00:00Z"));
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("TZID:Asia/Kolkata");
    expect(ics).toContain("RRULE:FREQ=WEEKLY;UNTIL=20270422T182959Z");
    expect(ics).toContain("EXDATE;TZID=Asia/Kolkata:20270222T083000,20270322T083000,20270419T083000");
    expect(ics).toContain("DTSTART;TZID=Asia/Kolkata:20270301T143000");
    expect(ics).toContain("BEGIN:VALARM");
    expect(ics).toContain("END:VCALENDAR");
  });

  it("encodes selected course codes into share URL", () => {
    const c1 = select(makeCourse({ code: "CS 201" }));
    const c2 = select(makeCourse({ code: "EE 211" }));
    const url = buildShareUrl("sem2", [c1, c2], "https://timetable-sable-nine.vercel.app/");
    expect(url).toContain("sem=sem2");
    expect(url).toContain("courses=CS+201%2CEE+211");
  });
});
