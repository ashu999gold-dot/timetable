import type { CustomEventItem, DayName, SelectedCourse } from "@/types/timetable";

const DAY_OFFSETS: Record<DayName, number> = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
};

function escapeIcs(str: string): string {
  return (str || "").replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
}

function formatIcsDate(date: Date, timeStr: string): string {
  const [h, m] = timeStr.split(":").map(Number);
  const d = new Date(date);
  d.setHours(Number.isFinite(h) ? h : 0, Number.isFinite(m) ? m : 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(
    d.getHours()
  )}${pad(d.getMinutes())}00`;
}

export function buildIcsContent(
  semId: string,
  courses: SelectedCourse[],
  customEvents: CustomEventItem[],
  now: Date = new Date()
): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const isSem2 = semId === "sem2";
  const refDate = new Date(isSem2 ? 2027 : 2026, isSem2 ? 0 : 7, 4);
  while (refDate.getDay() !== 1) {
    refDate.setDate(refDate.getDate() + 1);
  }
  const semEndUntil = isSem2 ? "20270515T235959Z" : "20261215T235959Z";

  const rows: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SlotSync IITGN//Timetable Generator//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "X-LIC-LOCATION:Asia/Kolkata",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "DTSTART:19700101T000000",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];

  for (const c of courses) {
    for (const s of c.slots) {
      const eventDate = new Date(refDate);
      eventDate.setDate(refDate.getDate() + (DAY_OFFSETS[s.day] ?? 0));
      rows.push(
        "BEGIN:VEVENT",
        `UID:iitgn-${semId}-${c.code}-${s.day}-${s.start}@slotsync.local`,
        `DTSTAMP:${stamp}`,
        `SUMMARY:${escapeIcs(`${c.code}: ${c.name}`)}`,
        `DESCRIPTION:${escapeIcs(
          `Course: ${c.name}\nInstructor: ${c.instructor || "TBA"}\nCredits: ${c.credits} (LTP: ${c.ltpc || "-"})\nSession: ${(s.type || "lecture").toUpperCase()}`
        )}`,
        `LOCATION:${escapeIcs(s.venue || "IITGN Campus")}`,
        `DTSTART;TZID=Asia/Kolkata:${formatIcsDate(eventDate, s.start)}`,
        `DTEND;TZID=Asia/Kolkata:${formatIcsDate(eventDate, s.end)}`,
        `RRULE:FREQ=WEEKLY;UNTIL=${semEndUntil}`,
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Class in 10 minutes",
        "TRIGGER:-PT10M",
        "END:VALARM",
        "END:VEVENT"
      );
    }
  }

  for (const evt of customEvents) {
    for (const day of evt.days) {
      const eventDate = new Date(refDate);
      eventDate.setDate(refDate.getDate() + (DAY_OFFSETS[day] ?? 0));
      rows.push(
        "BEGIN:VEVENT",
        `UID:custom-${evt.id}-${day}-${evt.start}@slotsync.local`,
        `DTSTAMP:${stamp}`,
        `SUMMARY:${escapeIcs(evt.title)}`,
        "LOCATION:Personal",
        `DTSTART;TZID=Asia/Kolkata:${formatIcsDate(eventDate, evt.start)}`,
        `DTEND;TZID=Asia/Kolkata:${formatIcsDate(eventDate, evt.end)}`,
        `RRULE:FREQ=WEEKLY;UNTIL=${semEndUntil}`,
        "END:VEVENT"
      );
    }
  }

  rows.push("END:VCALENDAR");
  return rows.join("\r\n");
}

export function downloadIcs(
  semId: string,
  courses: SelectedCourse[],
  customEvents: CustomEventItem[]
): void {
  const content = buildIcsContent(semId, courses, customEvents);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `IITGN-Schedule-${semId}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportSchedulePng(
  captureEl: HTMLElement,
  format: "desktop" | "mobile" | "paper",
  semId: string
): Promise<void> {
  const origWidth = captureEl.style.width;
  const origBg = captureEl.style.background;
  const branding = captureEl.querySelector("[data-export-branding]");
  const wasBrandingHidden = branding?.classList.contains("hidden");

  try {
    branding?.classList.remove("hidden");
    if (format === "desktop") {
      captureEl.style.width = "1280px";
      captureEl.style.background = "#0b0f17";
    } else if (format === "mobile") {
      captureEl.style.width = "760px";
      captureEl.style.background = "#0b0f17";
    } else {
      captureEl.style.width = "1200px";
      captureEl.style.background = "#ffffff";
      captureEl.classList.add("export-paper-mode");
    }

    await new Promise((r) => setTimeout(r, 80));

    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(captureEl, {
      scale: 2.5,
      backgroundColor: format === "paper" ? "#ffffff" : "#0b0f17",
      useCORS: true,
    });

    const link = document.createElement("a");
    link.download = `IITGN-Schedule-${semId}-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png", 1.0);
    link.click();
  } finally {
    captureEl.style.width = origWidth;
    captureEl.style.background = origBg;
    captureEl.classList.remove("export-paper-mode");
    if (wasBrandingHidden) branding?.classList.add("hidden");
  }
}

export function buildShareUrl(
  semId: string,
  courses: SelectedCourse[],
  baseUrl?: string
): string {
  const url = new URL(
    baseUrl ?? `${window.location.origin}${window.location.pathname}`
  );
  url.searchParams.set("sem", semId);
  if (courses.length > 0) {
    url.searchParams.set("courses", courses.map((c) => c.code).join(","));
  } else {
    url.searchParams.delete("courses");
  }
  return url.href;
}

export async function generateQrDataUrl(text: string): Promise<string> {
  const QRCode = await import("qrcode");
  return QRCode.toDataURL(text, {
    width: 240,
    margin: 2,
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });
}
