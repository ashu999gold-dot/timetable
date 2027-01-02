import type {
  AcademicMetrics,
  ConflictItem,
  ConflictResolution,
  Course,
  CoursePalette,
  CustomEventItem,
  DayName,
  DayWorkload,
  FatigueAlert,
  FreeWindow,
  GapWindow,
  GridBlockEntry,
  GridGeometry,
  PositionedGridBlock,
  ScheduleAnalysis,
  SearchFilters,
  SelectedCourse,
  StudyBlock,
  TimeSlotRow,
} from "@/types/timetable";

export const DAYS: readonly DayName[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
] as const;

export const DEPARTMENTS: readonly string[] = [
  "all",
  "CS",
  "EE",
  "ME",
  "ES",
  "MA",
  "HS",
  "CH",
  "CE",
  "CL",
  "MSE",
  "PH",
  "BE",
  "CG",
  "DES",
] as const;

export const SEM1_TIME_SLOTS: readonly TimeSlotRow[] = [
  { label: "08:30 – 09:50", start: "08:30", end: "09:50", slots: { Monday: "A1", Tuesday: "B1", Wednesday: "A2", Thursday: "C2", Friday: "B2" } },
  { label: "10:00 – 11:20", start: "10:00", end: "11:20", slots: { Monday: "C1", Tuesday: "D1", Wednesday: "E1", Thursday: "D2", Friday: "E2" } },
  { label: "11:30 – 12:50", start: "11:30", end: "12:50", slots: { Monday: "F1", Tuesday: "G1", Wednesday: "H2", Thursday: "F2", Friday: "G2" } },
  { label: "13:00 – 14:00", start: "13:00", end: "14:00", isBreak: true },
  { label: "14:00 – 15:20", start: "14:00", end: "15:20", slots: { Monday: "I1", Tuesday: "J1", Wednesday: "I2", Thursday: "K2", Friday: "J2" } },
  { label: "15:30 – 16:50", start: "15:30", end: "16:50", slots: { Monday: "K1", Tuesday: "L1", Wednesday: "M1", Thursday: "L2", Friday: "M2" } },
  { label: "17:00 – 18:20", start: "17:00", end: "18:20", slots: { Monday: "H1", Tuesday: "N1", Wednesday: "P1", Thursday: "N2", Friday: "P2" } },
];

/** Official IITGN Sem-II (2026–27) timings verified from 02-01-2027 PDF & ICS exports. */
export const SEM2_OFFICIAL_TIME_SLOTS: readonly TimeSlotRow[] = [
  { label: "08:30 – 09:50", start: "08:30", end: "09:50", slots: { Monday: "A1", Tuesday: "B1", Wednesday: "A2", Thursday: "C2", Friday: "B2" } },
  { label: "10:00 – 11:20", start: "10:00", end: "11:20", slots: { Monday: "C1", Tuesday: "D1", Wednesday: "E1", Thursday: "D2", Friday: "E2" } },
  { label: "11:30 – 12:50", start: "11:30", end: "12:50", slots: { Monday: "F1", Tuesday: "G1", Wednesday: "H2", Thursday: "F2", Friday: "G2" } },
  { label: "13:00 – 14:20", start: "13:00", end: "14:20", isBreak: true },
  { label: "14:30 – 15:50", start: "14:30", end: "15:50", slots: { Monday: "I1", Tuesday: "J1", Wednesday: "I2", Thursday: "K2", Friday: "J2" } },
  { label: "16:00 – 17:20", start: "16:00", end: "17:20", slots: { Monday: "K1", Tuesday: "L1", Wednesday: "M1", Thursday: "L2", Friday: "M2" } },
  { label: "17:30 – 18:50", start: "17:30", end: "18:50", slots: { Monday: "H1", Tuesday: "N1", Wednesday: "P1", Thursday: "N2", Friday: "P2" } },
];

export const STANDARD_TIME_SLOTS: readonly TimeSlotRow[] = SEM1_TIME_SLOTS;

const ROOM_ALIASES: Record<string, string> = {
  "Jibaben Patel Memorial Auditorium": "1/103",
  "Jasubhai Auditorium": "2/101",
  "Surendra C Sheth Learning Theatre": "1/101",
  "Jayshree S Sheth Learning Theatre": "1/102",
  "Jagdish Patel Learning Theatre": "10/201",
  "Harsha Patel Learning Theatre": "10/202",
};

export function formatCompactVenue(venue: string): string {
  const cleaned = (venue || "").trim();
  if (!cleaned || cleaned.toLowerCase() === "nan") return "TBA";
  if (cleaned === "Personal") return "Personal";

  const parts = cleaned
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    return `${parts.length} rooms`;
  }
  if (parts.length === 2) {
    return parts.map((p) => ROOM_ALIASES[p] || p).join(", ");
  }
  return ROOM_ALIASES[parts[0]] || parts[0];
}

export function getCourseQuarterTag(course: Pick<Course, "name" | "remarks">): string | null {
  const text = `${course.name || ""} ${course.remarks || ""}`;
  if (/\bQ\s*3\s*[-–]\s*4\b|\bsecond\s+half\b/i.test(text)) return "Q3–4";
  if (/\bQ\s*1\s*[-–]\s*2\b|\bfirst\s+half\b/i.test(text)) return "Q1–2";
  const single = text.match(/\b(Q[1-4])\b/i);
  return single ? single[1].toUpperCase() : null;
}

export function getBaseTimeSlotsForSemester(
  semId: string,
  catalogCourses?: Course[],
  explicitSlots?: TimeSlotRow[]
): TimeSlotRow[] {
  if (explicitSlots && explicitSlots.length >= 5) {
    return explicitSlots;
  }
  if (catalogCourses && catalogCourses.length > 0) {
    const usesShiftedAfternoon = catalogCourses.some((c) =>
      c.slots.some((s) => s.start === "14:30" || s.start === "16:00" || s.start === "17:30")
    );
    const usesLegacyAfternoon = catalogCourses.some((c) =>
      c.slots.some((s) => s.start === "14:00" || s.start === "15:30" || s.start === "17:00")
    );
    if (usesShiftedAfternoon && !usesLegacyAfternoon) {
      return [...SEM2_OFFICIAL_TIME_SLOTS];
    }
    if (usesLegacyAfternoon) {
      return [...SEM1_TIME_SLOTS];
    }
  }
  return semId === "sem2" ? [...SEM2_OFFICIAL_TIME_SLOTS] : [...SEM1_TIME_SLOTS];
}

export function isLunchFreeDaily(
  courses: SelectedCourse[],
  customEvents: CustomEventItem[],
  baseSlots: TimeSlotRow[]
): boolean {
  const breakSlot = baseSlots.find((s) => s.isBreak);
  if (!breakSlot) return true;
  for (const c of courses) {
    for (const s of c.slots) {
      if (timesOverlap(s.start, s.end, breakSlot.start, breakSlot.end)) return false;
    }
  }
  for (const e of customEvents) {
    if (timesOverlap(e.start, e.end, breakSlot.start, breakSlot.end)) return false;
  }
  return true;
}

export const EARLY_SLOT: TimeSlotRow = {
  label: "07:00 – 08:15",
  start: "07:00",
  end: "08:15",
  isEarly: true,
};

export const EVENING_SLOT: TimeSlotRow = {
  label: "18:30 – 19:50",
  start: "18:30",
  end: "19:50",
  isEvening: true,
};

export const SLOT_ROW_PX = 86;
export const BREAK_ROW_PX = 42;

const SLOT_MATRIX_LEGACY: Record<string, Partial<Record<DayName, string>>> = {
  "08:30": { Monday: "A1", Tuesday: "B1", Wednesday: "A2", Thursday: "C2", Friday: "B2" },
  "10:00": { Monday: "C1", Tuesday: "D1", Wednesday: "E1", Thursday: "D2", Friday: "E2" },
  "11:30": { Monday: "F1", Tuesday: "G1", Wednesday: "H2", Thursday: "F2", Friday: "G2" },
  "14:00": { Monday: "I1", Tuesday: "J1", Wednesday: "I2", Thursday: "K2", Friday: "J2" },
  "15:30": { Monday: "K1", Tuesday: "L1", Wednesday: "M1", Thursday: "L2", Friday: "M2" },
  "17:00": { Monday: "H1", Tuesday: "N1", Wednesday: "P1", Thursday: "N2", Friday: "P2" },
};

const SLOT_MATRIX_SEM2_SHIFTED: Record<string, Partial<Record<DayName, string>>> = {
  "08:30": { Monday: "A1", Tuesday: "B1", Wednesday: "A2", Thursday: "C2", Friday: "B2" },
  "10:00": { Monday: "C1", Tuesday: "D1", Wednesday: "E1", Thursday: "D2", Friday: "E2" },
  "11:30": { Monday: "F1", Tuesday: "G1", Wednesday: "H2", Thursday: "F2", Friday: "G2" },
  "14:30": { Monday: "I1", Tuesday: "J1", Wednesday: "I2", Thursday: "K2", Friday: "J2" },
  "16:00": { Monday: "K1", Tuesday: "L1", Wednesday: "M1", Thursday: "L2", Friday: "M2" },
  "17:30": { Monday: "H1", Tuesday: "N1", Wednesday: "P1", Thursday: "N2", Friday: "P2" },
};

export const EVENT_COLOR_PRESETS = [
  { label: "Indigo (Study / Project)", value: "rgba(99, 102, 241, 0.85)" },
  { label: "Coral (Sports / Fitness)", value: "rgba(244, 63, 94, 0.85)" },
  { label: "Emerald (Club / Activity)", value: "rgba(16, 185, 129, 0.85)" },
  { label: "Amber (Meals / Social)", value: "rgba(245, 158, 11, 0.85)" },
  { label: "Sky (Research / Lab)", value: "rgba(14, 165, 233, 0.85)" },
] as const;

export const COURSE_PALETTES: readonly CoursePalette[] = [
  {
    id: "blue",
    bg: "rgba(37, 99, 235, 0.22)",
    border: "rgba(96, 165, 250, 0.48)",
    text: "#eff6ff",
    lightBg: "rgba(37, 99, 235, 0.11)",
    lightBorder: "rgba(37, 99, 235, 0.34)",
    lightText: "#1e3a8a",
    accent: "#3b82f6",
  },
  {
    id: "emerald",
    bg: "rgba(5, 150, 105, 0.22)",
    border: "rgba(52, 211, 153, 0.48)",
    text: "#ecfdf5",
    lightBg: "rgba(5, 150, 105, 0.11)",
    lightBorder: "rgba(5, 150, 105, 0.34)",
    lightText: "#065f46",
    accent: "#10b981",
  },
  {
    id: "violet",
    bg: "rgba(124, 58, 237, 0.22)",
    border: "rgba(167, 139, 250, 0.48)",
    text: "#f5f3ff",
    lightBg: "rgba(124, 58, 237, 0.11)",
    lightBorder: "rgba(124, 58, 237, 0.34)",
    lightText: "#5b21b6",
    accent: "#8b5cf6",
  },
  {
    id: "amber",
    bg: "rgba(217, 119, 6, 0.22)",
    border: "rgba(251, 191, 36, 0.48)",
    text: "#fffbeb",
    lightBg: "rgba(217, 119, 6, 0.12)",
    lightBorder: "rgba(217, 119, 6, 0.36)",
    lightText: "#92400e",
    accent: "#f59e0b",
  },
  {
    id: "rose",
    bg: "rgba(225, 29, 72, 0.22)",
    border: "rgba(251, 113, 133, 0.48)",
    text: "#fff1f2",
    lightBg: "rgba(225, 29, 72, 0.11)",
    lightBorder: "rgba(225, 29, 72, 0.34)",
    lightText: "#9f1239",
    accent: "#f43f5e",
  },
  {
    id: "teal",
    bg: "rgba(13, 148, 136, 0.22)",
    border: "rgba(45, 212, 191, 0.48)",
    text: "#f0fdfa",
    lightBg: "rgba(13, 148, 136, 0.11)",
    lightBorder: "rgba(13, 148, 136, 0.34)",
    lightText: "#115e59",
    accent: "#14b8a6",
  },
  {
    id: "indigo",
    bg: "rgba(79, 70, 229, 0.22)",
    border: "rgba(129, 140, 248, 0.48)",
    text: "#eef2ff",
    lightBg: "rgba(79, 70, 229, 0.11)",
    lightBorder: "rgba(79, 70, 229, 0.34)",
    lightText: "#3730a3",
    accent: "#6366f1",
  },
  {
    id: "sky",
    bg: "rgba(2, 132, 199, 0.22)",
    border: "rgba(56, 189, 248, 0.48)",
    text: "#f0f9ff",
    lightBg: "rgba(2, 132, 199, 0.11)",
    lightBorder: "rgba(2, 132, 199, 0.34)",
    lightText: "#075985",
    accent: "#0ea5e9",
  },
];

export function pickPalette(existingCount: number): CoursePalette {
  return COURSE_PALETTES[existingCount % COURSE_PALETTES.length];
}

export function getStandardSlotCode(
  day: DayName,
  start: string,
  activeRow?: TimeSlotRow
): string {
  if (activeRow?.slots?.[day]) return activeRow.slots[day] ?? "";
  return SLOT_MATRIX_SEM2_SHIFTED[start]?.[day] ?? SLOT_MATRIX_LEGACY[start]?.[day] ?? "";
}

export function timeToMinutes(t: string): number {
  if (!t || !t.includes(":")) return 0;
  const [h, m] = t.split(":").map(Number);
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

export function compareTime(t1: string, t2: string): number {
  return timeToMinutes(t1) - timeToMinutes(t2);
}

export function getDuration(start: string, end: string): number {
  return timeToMinutes(end) - timeToMinutes(start);
}

export function formatDuration(minutes: number): string {
  if (minutes <= 0) return "0m";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function timesOverlap(
  start1: string,
  end1: string,
  start2: string,
  end2: string
): boolean {
  return compareTime(start1, end2) < 0 && compareTime(start2, end1) < 0;
}

export function fuzzyMatch(text: string, query: string): boolean {
  if (!text || !query) return false;
  const lower = text.toLowerCase();
  const q = query.toLowerCase().trim();
  if (lower.includes(q)) return true;
  const words = q.split(/\s+/);
  return words.every((w) => lower.includes(w));
}

export function filterCourses(courses: Course[], filters: SearchFilters): Course[] {
  const q = filters.query.trim().toLowerCase();
  let result = courses;

  if (filters.dept !== "all") {
    result = result.filter((c) => c.dept === filters.dept);
  }
  if (filters.level !== "all") {
    result = result.filter((c) => c.level === filters.level);
  }
  if (filters.special === "minor") {
    result = result.filter((c) => c.minor.trim().length > 0);
  } else if (filters.special === "elective") {
    result = result.filter((c) => c.hss_bs.trim().length > 0);
  }
  if (filters.time !== "all") {
    result = result.filter((c) => {
      if (!c.slots.length) return false;
      return c.slots.some((s) => {
        const hour = parseInt(s.start.split(":")[0], 10);
        if (filters.time === "morning") return hour < 12;
        if (filters.time === "afternoon") return hour >= 12 && hour < 17;
        return hour >= 17;
      });
    });
  }
  if (q.length > 0) {
    result = result.filter((c) => {
      const slotMeta = c.slots.map((s) => `${s.slot_code} ${s.venue}`).join(" ").toLowerCase();
      return (
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        slotMeta.includes(q) ||
        fuzzyMatch(c.name, q)
      );
    });
  }

  return result;
}

export function detectConflicts(
  courses: SelectedCourse[],
  customEvents: CustomEventItem[]
): ConflictItem[] {
  const conflicts: ConflictItem[] = [];

  for (let i = 0; i < courses.length; i++) {
    for (let j = i + 1; j < courses.length; j++) {
      const c1 = courses[i];
      const c2 = courses[j];
      for (const s1 of c1.slots) {
        for (const s2 of c2.slots) {
          if (s1.day === s2.day && timesOverlap(s1.start, s1.end, s2.start, s2.end)) {
            conflicts.push({
              type: "course-course",
              course1: c1.code,
              name1: c1.name,
              course2: c2.code,
              name2: c2.name,
              day: s1.day,
              time1: `${s1.start} – ${s1.end}`,
              time2: `${s2.start} – ${s2.end}`,
              slot1Start: s1.start,
              slot2Start: s2.start,
            });
          }
        }
      }
    }
  }

  for (const course of courses) {
    for (const s of course.slots) {
      for (const evt of customEvents) {
        if (evt.days.includes(s.day) && timesOverlap(s.start, s.end, evt.start, evt.end)) {
          conflicts.push({
            type: "course-custom",
            course1: course.code,
            name1: course.name,
            course2: evt.title,
            name2: "Custom Activity",
            day: s.day,
            time1: `${s.start} – ${s.end}`,
            time2: `${evt.start} – ${evt.end}`,
            slot1Start: s.start,
            slot2Start: evt.start,
          });
        }
      }
    }
  }

  return conflicts;
}

export function courseClashesWithSchedule(
  candidate: Course,
  selectedCourses: SelectedCourse[],
  customEvents: CustomEventItem[],
  ignoreCode?: string
): boolean {
  for (const s1 of candidate.slots) {
    for (const sel of selectedCourses) {
      if (ignoreCode && sel.code === ignoreCode) continue;
      for (const s2 of sel.slots) {
        if (s1.day === s2.day && timesOverlap(s1.start, s1.end, s2.start, s2.end)) {
          return true;
        }
      }
    }
    for (const evt of customEvents) {
      if (evt.days.includes(s1.day) && timesOverlap(s1.start, s1.end, evt.start, evt.end)) {
        return true;
      }
    }
  }
  return false;
}

export function findConflictResolutions(
  clashingCode: string,
  allCourses: Course[],
  selectedCourses: SelectedCourse[],
  customEvents: CustomEventItem[]
): ConflictResolution {
  const current = selectedCourses.find((c) => c.code === clashingCode);
  if (!current) return { sections: [], alternatives: [] };

  const baseMatch = clashingCode.match(/^([A-Za-z]+\s*\d+)/);
  const baseCode = baseMatch ? baseMatch[1].trim() : clashingCode;
  const selectedCodes = new Set(selectedCourses.map((c) => c.code));

  const sections = allCourses.filter(
    (c) =>
      c.code !== clashingCode &&
      !selectedCodes.has(c.code) &&
      c.code.startsWith(baseCode) &&
      c.slots.length > 0 &&
      !courseClashesWithSchedule(c, selectedCourses, customEvents, clashingCode)
  );

  const alternatives = allCourses
    .filter(
      (c) =>
        c.code !== clashingCode &&
        !c.code.startsWith(baseCode) &&
        !selectedCodes.has(c.code) &&
        c.dept === current.dept &&
        c.level === current.level &&
        c.slots.length > 0 &&
        !courseClashesWithSchedule(c, selectedCourses, customEvents, clashingCode)
    )
    .slice(0, 6);

  return { sections, alternatives };
}

export function findCoursesForSlot(
  day: DayName,
  start: string,
  allCourses: Course[],
  selectedCourses: SelectedCourse[],
  customEvents: CustomEventItem[]
): Course[] {
  const selectedCodes = new Set(selectedCourses.map((c) => c.code));
  return allCourses.filter((course) => {
    if (selectedCodes.has(course.code)) return false;
    const hasSlot = course.slots.some((s) => s.day === day && s.start === start);
    if (!hasSlot) return false;
    return !courseClashesWithSchedule(course, selectedCourses, customEvents);
  });
}

export function calculateAcademicMetrics(
  courses: SelectedCourse[],
  customEvents: CustomEventItem[] = []
): AcademicMetrics {
  let totalCredits = 0;
  let totalLectureHrs = 0;
  let totalTutorialHrs = 0;
  let totalLabHrs = 0;
  const deptBreakdown: Record<string, number> = {};

  for (const c of courses) {
    const cred = Number(c.credits) || 0;
    totalCredits += cred;
    totalLectureHrs += Number(c.lecture_hrs) || 0;
    totalTutorialHrs += Number(c.tutorial_hrs) || 0;
    totalLabHrs += Number(c.lab_hrs) || 0;
    const dept = c.dept || "OTHER";
    deptBreakdown[dept] = (deptBreakdown[dept] || 0) + cred;
  }

  const dayWorkload = {} as Record<DayName, DayWorkload>;
  for (const d of DAYS) {
    dayWorkload[d] = { hours: 0, classes: 0, slots: [] };
  }

  for (const c of courses) {
    for (const s of c.slots) {
      if (dayWorkload[s.day]) {
        dayWorkload[s.day].hours += Math.max(0, getDuration(s.start, s.end)) / 60;
        dayWorkload[s.day].classes += 1;
        dayWorkload[s.day].slots.push({
          code: c.code,
          start: s.start,
          end: s.end,
          type: s.type || "lecture",
          venue: s.venue,
        });
      }
    }
  }

  for (const evt of customEvents) {
    for (const d of evt.days) {
      if (dayWorkload[d]) {
        dayWorkload[d].slots.push({
          code: evt.title,
          start: evt.start,
          end: evt.end,
          type: "event",
          venue: "Personal",
        });
      }
    }
  }

  for (const d of DAYS) {
    dayWorkload[d].slots.sort((a, b) => compareTime(a.start, b.start));
    dayWorkload[d].hours = Math.round(dayWorkload[d].hours * 10) / 10;
  }

  const weeklyContactHours =
    Math.round(DAYS.reduce((sum, d) => sum + dayWorkload[d].hours, 0) * 10) / 10;

  let loadStatus = "Empty";
  let loadBadgeVariant: AcademicMetrics["loadBadgeVariant"] = "neutral";
  let loadAdvice = "Add courses to build your semester schedule";

  if (totalCredits > 0 && totalCredits < 12) {
    loadStatus = "Underload";
    loadBadgeVariant = "warning";
    loadAdvice = "Below typical IITGN minimum threshold (12 credits)";
  } else if (totalCredits >= 12 && totalCredits <= 20) {
    loadStatus = "Optimal";
    loadBadgeVariant = "success";
    loadAdvice = "Standard balanced semester load (12–20 credits)";
  } else if (totalCredits > 20 && totalCredits <= 24) {
    loadStatus = "Heavy";
    loadBadgeVariant = "warning";
    loadAdvice = "High workload — plan assignments and lab prep carefully";
  } else if (totalCredits > 24) {
    loadStatus = "Overload";
    loadBadgeVariant = "danger";
    loadAdvice = "Exceeds standard 24-credit ceiling; requires DUGC/Senate approval";
  }

  return {
    totalCredits: Math.round(totalCredits * 10) / 10,
    totalLectureHrs: Math.round(totalLectureHrs * 10) / 10,
    totalTutorialHrs: Math.round(totalTutorialHrs * 10) / 10,
    totalLabHrs: Math.round(totalLabHrs * 10) / 10,
    weeklyContactHours,
    loadStatus,
    loadBadgeVariant,
    loadAdvice,
    deptBreakdown,
    dayWorkload,
    courseCount: courses.length,
  };
}

export function analyzeSchedule(
  courses: SelectedCourse[],
  customEvents: CustomEventItem[]
): ScheduleAnalysis {
  const metrics = calculateAcademicMetrics(courses, customEvents);
  if (metrics.courseCount === 0) {
    return {
      hasSchedule: false,
      message: "Select courses to view credit load, daily hours, and open gaps.",
    };
  }

  const gaps: GapWindow[] = [];
  const studyBlocks: StudyBlock[] = [];
  const fatigueAlerts: FatigueAlert[] = [];
  const freeWindows: FreeWindow[] = [];

  for (const day of DAYS) {
    const classSlots = metrics.dayWorkload[day].slots.filter((s) => s.type !== "event");

    if (classSlots.length === 0) {
      freeWindows.push({
        day,
        period: "Full Day",
        message: `No scheduled classes on ${day}`,
      });
      continue;
    }

    const morning = classSlots.filter((s) => compareTime(s.start, "13:00") < 0);
    const afternoon = classSlots.filter((s) => compareTime(s.start, "13:00") >= 0);
    if (morning.length === 0) {
      freeWindows.push({ day, period: "Morning", message: `Free morning on ${day}` });
    }
    if (afternoon.length === 0) {
      freeWindows.push({ day, period: "Afternoon", message: `Free afternoon on ${day}` });
    }

    for (let i = 0; i < classSlots.length - 1; i++) {
      const gapMinutes = getDuration(classSlots[i].end, classSlots[i + 1].start);
      if (gapMinutes >= 15 && gapMinutes <= 240) {
        const gap: GapWindow = {
          day,
          start: classSlots[i].end,
          end: classSlots[i + 1].start,
          duration: gapMinutes,
          afterCourse: classSlots[i].code,
          beforeCourse: classSlots[i + 1].code,
        };
        gaps.push(gap);
        if (gapMinutes >= 45) {
          studyBlocks.push({
            ...gap,
            durationStr: formatDuration(gapMinutes),
            note:
              gapMinutes >= 90
                ? "Long block suited for problem sets, labs, or deep reading"
                : `Quick review window after ${gap.afterCourse}`,
            type: gapMinutes >= 90 ? "focus" : "review",
          });
        }
      }
    }

    // Back-to-back class runs (>= 3 classes with <= 15 min break)
    let run = [classSlots[0]];
    const flushRun = () => {
      if (run.length >= 3) {
        const start = run[0].start;
        const end = run[run.length - 1].end;
        fatigueAlerts.push({
          day,
          start,
          end,
          durationMin: getDuration(start, end),
          courses: run.map((r) => r.code),
          message: `${run.length} consecutive classes (${run.map((r) => r.code).join(" → ")}) from ${start} to ${end}.`,
        });
      }
    };
    for (let i = 1; i < classSlots.length; i++) {
      const gap = getDuration(classSlots[i - 1].end, classSlots[i].start);
      if (gap <= 15) {
        run.push(classSlots[i]);
      } else {
        flushRun();
        run = [classSlots[i]];
      }
    }
    flushRun();
  }

  return {
    hasSchedule: true,
    metrics,
    gaps,
    studyBlocks,
    fatigueAlerts,
    freeWindows,
  };
}

export function getActiveTimeSlots(
  courses: SelectedCourse[],
  customEvents: CustomEventItem[],
  baseSlots: readonly TimeSlotRow[] = STANDARD_TIME_SLOTS
): TimeSlotRow[] {
  const latestEnd = baseSlots.reduce(
    (max, s) => (s.end > max ? s.end : max),
    "18:20"
  );
  const earliestStart = baseSlots.reduce(
    (min, s) => (s.start < min ? s.start : min),
    "08:30"
  );

  const hasEvening =
    courses.some((c) => c.slots.some((s) => s.end > latestEnd)) ||
    customEvents.some((e) => e.end > latestEnd);

  const hasEarly =
    courses.some((c) => c.slots.some((s) => s.start < earliestStart)) ||
    customEvents.some((e) => e.start < earliestStart);

  let slots = [...baseSlots];
  if (hasEarly) slots = [EARLY_SLOT, ...slots];
  if (hasEvening) slots = [...slots, EVENING_SLOT];
  return slots;
}

export function computeSlotGeometry(activeSlots: TimeSlotRow[]): GridGeometry {
  let cursor = 0;
  const bands = activeSlots.map((slot) => {
    const height = slot.isBreak ? BREAK_ROW_PX : SLOT_ROW_PX;
    const band = {
      startMin: timeToMinutes(slot.start),
      endMin: timeToMinutes(slot.end),
      top: cursor,
      height,
      isBreak: Boolean(slot.isBreak),
    };
    cursor += height;
    return band;
  });

  const timeToY = (timeStr: string, clampEnd = false): number => {
    const mins = timeToMinutes(timeStr);
    if (bands.length === 0) return 0;
    if (mins <= bands[0].startMin) return bands[0].top;

    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      if (mins <= b.endMin) {
        const ratio = (mins - b.startMin) / Math.max(b.endMin - b.startMin, 1);
        return b.top + Math.max(0, Math.min(1, ratio)) * b.height;
      }
      if (i + 1 < bands.length && mins < bands[i + 1].startMin) {
        return clampEnd ? b.top + b.height : bands[i + 1].top;
      }
    }
    const last = bands[bands.length - 1];
    return last.top + last.height;
  };

  return { totalHeight: cursor, bands, timeToY };
}

export function assignOverlapColumns(dayEntries: GridBlockEntry[]): PositionedGridBlock[] {
  if (dayEntries.length === 0) return [];
  const sorted = [...dayEntries].sort(
    (a, b) =>
      timeToMinutes(a.start) - timeToMinutes(b.start) ||
      timeToMinutes(b.end) - timeToMinutes(a.end)
  );

  const clusters: GridBlockEntry[][] = [];
  let current: GridBlockEntry[] = [];
  let clusterEnd = -1;

  for (const entry of sorted) {
    const s = timeToMinutes(entry.start);
    const e = timeToMinutes(entry.end);
    if (current.length === 0 || s < clusterEnd) {
      current.push(entry);
      clusterEnd = Math.max(clusterEnd, e);
    } else {
      clusters.push(current);
      current = [entry];
      clusterEnd = e;
    }
  }
  if (current.length > 0) clusters.push(current);

  const positioned: PositionedGridBlock[] = [];
  for (const cluster of clusters) {
    const colEnds: number[] = [];
    const assigned = cluster.map((entry) => {
      const s = timeToMinutes(entry.start);
      const e = timeToMinutes(entry.end);
      let col = colEnds.findIndex((endMin) => endMin <= s);
      if (col === -1) {
        col = colEnds.length;
        colEnds.push(e);
      } else {
        colEnds[col] = e;
      }
      return { entry, col };
    });
    const totalCols = Math.max(colEnds.length, 1);
    for (const item of assigned) {
      positioned.push({ entry: item.entry, col: item.col, totalCols });
    }
  }

  return positioned;
}
