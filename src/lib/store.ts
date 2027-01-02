import { pickPalette } from "@/lib/schedule-math";
import { safeJsonParse, sanitizeCustomEvent, sanitizeTheme } from "@/lib/security";
import type {
  Course,
  CustomEventItem,
  ScheduleDraft,
  SelectedCourse,
  ThemeMode,
} from "@/types/timetable";

export interface ScheduleSnapshot {
  courses: SelectedCourse[];
  events: CustomEventItem[];
}

export interface ScheduleStore {
  loadTheme(): ThemeMode;
  saveTheme(theme: ThemeMode): void;
  loadSchedule(semId: string, catalog: Course[]): ScheduleSnapshot;
  saveSchedule(semId: string, snapshot: ScheduleSnapshot): void;
  loadDrafts(): ScheduleDraft[];
  saveDrafts(drafts: ScheduleDraft[]): void;
}

const THEME_KEY = "app_theme";
const DRAFTS_KEY = "saved_drafts";

export class LocalStorageScheduleStore implements ScheduleStore {
  loadTheme(): ThemeMode {
    try {
      return sanitizeTheme(localStorage.getItem(THEME_KEY));
    } catch {
      return "dark";
    }
  }

  saveTheme(theme: ThemeMode): void {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }

  loadSchedule(semId: string, catalog: Course[]): ScheduleSnapshot {
    try {
      const rawCourses = safeJsonParse<unknown[]>(
        localStorage.getItem(`saved_schedule_${semId}`),
        []
      );
      const courses: SelectedCourse[] = [];
      if (Array.isArray(rawCourses)) {
        rawCourses.forEach((entry, idx) => {
          if (!entry || typeof entry !== "object") return;
          const obj = entry as Partial<SelectedCourse>;
          if (!obj.code || typeof obj.code !== "string") return;
          const full = catalog.find((c) => c.code === obj.code);
          const merged = full ?? (obj as Course);
          if (!merged.slots) return;
          courses.push({
            ...merged,
            palette: obj.palette ?? pickPalette(idx),
          });
        });
      }

      const rawEvents = safeJsonParse<unknown[]>(
        localStorage.getItem(`saved_events_${semId}`),
        []
      );
      const events = Array.isArray(rawEvents)
        ? rawEvents
            .map((e) => sanitizeCustomEvent(e))
            .filter((e): e is CustomEventItem => e !== null)
        : [];

      return { courses, events };
    } catch {
      return { courses: [], events: [] };
    }
  }

  saveSchedule(semId: string, snapshot: ScheduleSnapshot): void {
    try {
      localStorage.setItem(`saved_schedule_${semId}`, JSON.stringify(snapshot.courses));
      localStorage.setItem(`saved_events_${semId}`, JSON.stringify(snapshot.events));
    } catch {
      // ignore storage errors
    }
  }

  loadDrafts(): ScheduleDraft[] {
    try {
      const raw = safeJsonParse<unknown[]>(localStorage.getItem(DRAFTS_KEY), []);
      if (!Array.isArray(raw)) return [];
      return raw
        .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === "object"))
        .map((d, idx) => ({
          id: typeof d.id === "string" && d.id ? d.id : `draft-${idx}-${String(d.date ?? "")}`,
          name: String(d.name ?? "Untitled Draft").slice(0, 80),
          sem: d.sem === "sem1" ? "sem1" : "sem2",
          date: typeof d.date === "string" ? d.date : new Date().toISOString(),
          courses: Array.isArray(d.courses) ? (d.courses as SelectedCourse[]) : [],
          events: Array.isArray(d.events)
            ? d.events
                .map((e) => sanitizeCustomEvent(e))
                .filter((e): e is CustomEventItem => e !== null)
            : [],
        }));
    } catch {
      return [];
    }
  }

  saveDrafts(drafts: ScheduleDraft[]): void {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // ignore storage errors
    }
  }
}

export const defaultScheduleStore: ScheduleStore = new LocalStorageScheduleStore();
