export type DayName = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

export type SlotType = "lecture" | "tutorial" | "lab";

export type ThemeMode = "dark" | "light" | "oled";

export type SemesterId = "sem1" | "sem2";

export interface SlotEntry {
  day: DayName;
  start: string; // HH:MM
  end: string; // HH:MM
  slot_code: string;
  type: SlotType;
  venue: string;
}

export interface Course {
  code: string;
  name: string;
  dept: string;
  level: string;
  category: string;
  ltpc: string;
  credits: number;
  lecture_hrs: number;
  tutorial_hrs: number;
  lab_hrs: number;
  instructor: string;
  slots: SlotEntry[];
  prereq: string;
  remarks: string;
  minor: string;
  hss_bs: string;
  course_plan: string;
}

export interface SemesterInfo {
  id: string;
  label: string;
  version: string;
  sourceUpdatedAt?: string | null;
  timeSlots?: TimeSlotRow[];
  courses: Course[];
}

export interface TimetableDataset {
  defaultSemesterId: string;
  updatedAt: string;
  semesters: Record<string, SemesterInfo>;
}

export interface CoursePalette {
  id: string;
  bg: string;
  border: string;
  text: string;
  lightBg: string;
  lightBorder: string;
  lightText: string;
  accent: string;
}

export interface SelectedCourse extends Course {
  palette: CoursePalette;
}

export interface CustomEventItem {
  id: string;
  title: string;
  days: DayName[];
  start: string;
  end: string;
  color: string;
}

export interface ConflictItem {
  type: "course-course" | "course-custom";
  course1: string;
  name1: string;
  course2: string;
  name2: string;
  day: DayName;
  time1: string;
  time2: string;
  slot1Start: string;
  slot2Start: string;
}

export interface ConflictResolution {
  sections: Course[];
  alternatives: Course[];
}

export interface DayWorkloadSlot {
  code: string;
  start: string;
  end: string;
  type: SlotType | "event";
  venue: string;
}

export interface DayWorkload {
  hours: number;
  classes: number;
  slots: DayWorkloadSlot[];
}

export interface AcademicMetrics {
  totalCredits: number;
  totalLectureHrs: number;
  totalTutorialHrs: number;
  totalLabHrs: number;
  weeklyContactHours: number;
  loadStatus: string;
  loadBadgeVariant: "neutral" | "success" | "warning" | "danger";
  loadAdvice: string;
  deptBreakdown: Record<string, number>;
  dayWorkload: Record<DayName, DayWorkload>;
  courseCount: number;
}

export interface GapWindow {
  day: DayName;
  start: string;
  end: string;
  duration: number;
  afterCourse: string;
  beforeCourse: string;
}

export interface StudyBlock extends GapWindow {
  durationStr: string;
  note: string;
  type: "focus" | "review";
}

export interface FatigueAlert {
  day: DayName;
  start: string;
  end: string;
  durationMin: number;
  courses: string[];
  message: string;
}

export interface FreeWindow {
  day: DayName;
  period: "Full Day" | "Morning" | "Afternoon";
  message: string;
}

export interface ScheduleAnalysis {
  hasSchedule: boolean;
  message?: string;
  metrics?: AcademicMetrics;
  gaps?: GapWindow[];
  studyBlocks?: StudyBlock[];
  fatigueAlerts?: FatigueAlert[];
  freeWindows?: FreeWindow[];
}

export interface ScheduleDraft {
  id: string;
  name: string;
  sem: string;
  date: string;
  courses: SelectedCourse[];
  events: CustomEventItem[];
}

export interface TimeSlotRow {
  label: string;
  start: string;
  end: string;
  isBreak?: boolean;
  isEarly?: boolean;
  isEvening?: boolean;
  slots?: Partial<Record<DayName, string>>;
}

export interface GridBand {
  startMin: number;
  endMin: number;
  top: number;
  height: number;
  isBreak: boolean;
}

export interface GridGeometry {
  totalHeight: number;
  bands: GridBand[];
  timeToY: (timeStr: string, clampEnd?: boolean) => number;
}

export interface GridBlockEntry {
  id: string;
  codeOrTitle: string;
  subtitle: string;
  start: string;
  end: string;
  venue: string;
  type: SlotType | "event";
  isCustom: boolean;
  hasClash: boolean;
  course?: SelectedCourse;
  customEvent?: CustomEventItem;
  palette?: CoursePalette;
  color?: string;
}

export interface PositionedGridBlock {
  entry: GridBlockEntry;
  col: number;
  totalCols: number;
}

export interface SearchFilters {
  query: string;
  dept: string;
  level: string;
  time: "all" | "morning" | "afternoon" | "evening";
  special: "all" | "minor" | "elective";
}
