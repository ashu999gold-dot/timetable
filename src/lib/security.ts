import type { CustomEventItem, DayName, ThemeMode } from "@/types/timetable";

const VALID_DAYS: ReadonlySet<string> = new Set([
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
]);

const DEFAULT_EVENT_COLOR = "rgba(99, 102, 241, 0.85)";
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidDay(day: string): day is DayName {
  return VALID_DAYS.has(day);
}

export function sanitizeColor(color: unknown): string {
  const val = String(color ?? "").trim();
  if (
    /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/.test(
      val
    )
  ) {
    return val;
  }
  if (/^#[0-9a-fA-F]{3,8}$/.test(val)) {
    return val;
  }
  return DEFAULT_EVENT_COLOR;
}

export function getSafeHttpUrl(rawUrl: unknown): string | null {
  const trimmed = String(rawUrl ?? "").trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

export function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function sanitizeTheme(raw: unknown): ThemeMode {
  return raw === "light" || raw === "oled" ? raw : "dark";
}

export function sanitizeCustomEvent(raw: unknown): CustomEventItem | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const title = String(obj.title ?? "").trim().slice(0, 80);
  const start = String(obj.start ?? "").trim();
  const end = String(obj.end ?? "").trim();
  const days = Array.isArray(obj.days)
    ? obj.days.filter((d): d is DayName => typeof d === "string" && isValidDay(d))
    : [];

  if (!title || !TIME_RE.test(start) || !TIME_RE.test(end) || days.length === 0) {
    return null;
  }

  return {
    id:
      typeof obj.id === "string" && obj.id.trim()
        ? obj.id
        : `evt-${title}-${start}-${days.join("")}`,
    title,
    days,
    start,
    end,
    color: sanitizeColor(obj.color),
  };
}
