import { useMemo } from "react";
import { motion } from "motion/react";
import {
  DAYS,
  BREAK_ROW_PX,
  SLOT_ROW_PX,
  assignOverlapColumns,
  computeSlotGeometry,
  getActiveTimeSlots,
  getStandardSlotCode,
  timesOverlap,
} from "@/lib/schedule-math";
import { sanitizeColor } from "@/lib/security";
import { cn } from "@/lib/utils";
import type {
  ConflictItem,
  Course,
  CustomEventItem,
  DayName,
  GridBlockEntry,
  SelectedCourse,
  ThemeMode,
} from "@/types/timetable";

interface TimetableGridProps {
  semesterLabel: string;
  selectedCourses: SelectedCourse[];
  customEvents: CustomEventItem[];
  conflicts: ConflictItem[];
  previewCourse: Course | null;
  theme: ThemeMode;
  mobileDay: "all" | DayName;
  captureRef: React.RefObject<HTMLDivElement | null>;
  headerRight: React.ReactNode;
  onMobileDayChange: (day: "all" | DayName) => void;
  onEmptySlotClick: (day: DayName, start: string, end: string, slotCode: string) => void;
  onCourseClick: (course: SelectedCourse) => void;
  onCustomEventClick: (event: CustomEventItem) => void;
}

export function TimetableGrid({
  semesterLabel,
  selectedCourses,
  customEvents,
  conflicts,
  previewCourse,
  theme,
  mobileDay,
  captureRef,
  headerRight,
  onMobileDayChange,
  onEmptySlotClick,
  onCourseClick,
  onCustomEventClick,
}: TimetableGridProps) {
  const isLight = theme === "light";

  const activeSlots = useMemo(
    () => getActiveTimeSlots(selectedCourses, customEvents),
    [selectedCourses, customEvents]
  );

  const geometry = useMemo(() => computeSlotGeometry(activeSlots), [activeSlots]);

  const blocksByDay = useMemo(() => {
    const map = {} as Record<DayName, GridBlockEntry[]>;
    for (const d of DAYS) map[d] = [];

    for (const c of selectedCourses) {
      for (const s of c.slots) {
        if (!map[s.day]) continue;
        const hasClash = conflicts.some(
          (conf) =>
            (conf.course1 === c.code && conf.day === s.day && conf.slot1Start === s.start) ||
            (conf.course2 === c.code && conf.day === s.day && conf.slot2Start === s.start)
        );
        map[s.day].push({
          id: `c-${c.code}-${s.day}-${s.start}-${s.type}`,
          codeOrTitle: c.code,
          subtitle: c.name,
          start: s.start,
          end: s.end,
          venue: s.venue || "TBA",
          type: s.type || "lecture",
          isCustom: false,
          hasClash,
          course: c,
          palette: c.palette,
        });
      }
    }

    for (const evt of customEvents) {
      for (const day of evt.days) {
        if (!map[day]) continue;
        const hasClash = conflicts.some(
          (conf) =>
            (conf.course1 === evt.title && conf.day === day) ||
            (conf.course2 === evt.title && conf.day === day)
        );
        map[day].push({
          id: `e-${evt.id}-${day}`,
          codeOrTitle: evt.title,
          subtitle: "Personal activity",
          start: evt.start,
          end: evt.end,
          venue: "Personal",
          type: "event",
          isCustom: true,
          hasClash,
          customEvent: evt,
          color: sanitizeColor(evt.color),
        });
      }
    }

    return map;
  }, [selectedCourses, customEvents, conflicts]);

  const previewSlotsByDay = useMemo(() => {
    const map = {} as Record<
      DayName,
      { start: string; end: string; venue: string; clashes: boolean; code: string; name: string }[]
    >;
    for (const d of DAYS) map[d] = [];
    if (!previewCourse) return map;

    for (const s of previewCourse.slots) {
      if (!map[s.day]) continue;
      let clashes = false;
      for (const sel of selectedCourses) {
        if (sel.slots.some((s2) => s2.day === s.day && timesOverlap(s.start, s.end, s2.start, s2.end))) {
          clashes = true;
          break;
        }
      }
      if (!clashes) {
        for (const evt of customEvents) {
          if (evt.days.includes(s.day) && timesOverlap(s.start, s.end, evt.start, evt.end)) {
            clashes = true;
            break;
          }
        }
      }
      map[s.day].push({
        start: s.start,
        end: s.end,
        venue: s.venue || "TBA",
        clashes,
        code: previewCourse.code,
        name: previewCourse.name,
      });
    }
    return map;
  }, [previewCourse, selectedCourses, customEvents]);

  return (
    <section className="min-w-0 max-w-full rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h2
            id="schedule-heading"
            tabIndex={-1}
            className="text-[15px] font-bold tracking-tight text-foreground focus:outline-none"
          >
            Weekly Schedule
          </h2>
          <p className="text-xs text-subtle-foreground">
            Click any empty slot to browse clash-free courses at that time
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mobile Day Tabs */}
          <div
            className="flex items-center gap-0.5 overflow-x-auto rounded-lg border border-line bg-elevated p-0.5 md:hidden"
            role="tablist"
            aria-label="Select day"
          >
            {(["all", ...DAYS] as const).map((day) => {
              const active = mobileDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onMobileDayChange(day)}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                    active ? "bg-accent text-white" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {day === "all" ? "All" : day.slice(0, 3)}
                </button>
              );
            })}
          </div>

          {headerRight}
        </div>
      </div>

      {/* Capture Area for PNG & Print */}
      <div
        ref={captureRef}
        className="print-container overflow-x-auto rounded-xl border border-line bg-canvas"
      >
        <div
          data-export-branding
          className="hidden items-center justify-between border-b border-line bg-elevated px-4 py-2.5 text-sm font-bold"
        >
          <span>IIT Gandhinagar · Timetable</span>
          <span className="font-mono text-xs text-accent">{semesterLabel}</span>
        </div>

        <div
          className={cn(
            "flex",
            mobileDay === "all" ? "min-w-[700px]" : "min-w-full md:min-w-[700px]"
          )}
        >
          {/* Time Axis */}
          <div className="grid-chrome w-[74px] shrink-0 border-r border-line bg-surface">
            <div className="grid-chrome flex h-9 items-center justify-center border-b border-line font-mono text-[10px] font-semibold uppercase tracking-wider text-subtle-foreground">
              IST
            </div>
            {activeSlots.map((slot) => (
              <div
                key={`time-${slot.start}`}
                style={{ height: slot.isBreak ? BREAK_ROW_PX : SLOT_ROW_PX }}
                className={cn(
                  "grid-chrome flex flex-col items-center justify-center border-b border-line px-1 font-mono last:border-b-0",
                  slot.isBreak && "bg-elevated"
                )}
              >
                <span className="text-[11px] font-semibold text-foreground tabular-nums">
                  {slot.start}
                </span>
                <span className="text-[10px] text-subtle-foreground tabular-nums">
                  {slot.end}
                </span>
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {DAYS.map((day) => {
            const hiddenOnMobile = mobileDay !== "all" && mobileDay !== day;
            const positioned = assignOverlapColumns(blocksByDay[day]);
            const previews = previewSlotsByDay[day];

            return (
              <div
                key={day}
                className={cn(
                  "flex min-w-[120px] flex-1 flex-col border-r border-line last:border-r-0",
                  hiddenOnMobile && "hidden md:flex"
                )}
              >
                <div className="grid-chrome flex h-9 items-center justify-center border-b border-line bg-surface text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {day.slice(0, 3)}
                </div>

                <div
                  className="relative flex-1"
                  style={{ height: geometry.totalHeight }}
                >
                  {/* Background Clickable Slot Cells */}
                  {activeSlots.map((slot) => {
                    if (slot.isBreak) {
                      return (
                        <div
                          key={`${day}-break`}
                          style={{ height: BREAK_ROW_PX }}
                          className="lunch-hatch flex items-center justify-center border-b border-line text-[10px] font-semibold tracking-widest text-subtle-foreground"
                        >
                          {day === "Wednesday" ? "LUNCH BREAK" : ""}
                        </div>
                      );
                    }
                    const slotCode = getStandardSlotCode(day, slot.start);
                    return (
                      <button
                        key={`${day}-${slot.start}`}
                        type="button"
                        onClick={() => onEmptySlotClick(day, slot.start, slot.end, slotCode)}
                        aria-label={`Browse clash-free courses for ${day} ${slot.start} to ${slot.end}${
                          slotCode ? ` (Slot ${slotCode})` : ""
                        }`}
                        style={{ height: SLOT_ROW_PX }}
                        className="grid-cell-line group relative block w-full cursor-pointer border-b border-line bg-transparent text-left transition-colors last:border-b-0 hover:bg-accent-soft focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                      >
                        {slotCode && (
                          <span className="pointer-events-none absolute right-2 top-1.5 font-mono text-[10px] font-semibold text-subtle-foreground opacity-45 transition-opacity group-hover:opacity-90">
                            {slotCode}
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Positioned Course & Event Blocks */}
                  <div className="pointer-events-none absolute inset-0">
                    {positioned.map(({ entry, col, totalCols }) => {
                      const top = geometry.timeToY(entry.start, false) + 2;
                      const bottom = geometry.timeToY(entry.end, true) - 2;
                      const height = Math.max(bottom - top, 36);

                      const widthPct = 100 / totalCols;
                      const leftPct = widthPct * col;

                      let bg = "";
                      let border = "";
                      let text = "";

                      if (entry.isCustom) {
                        const base = entry.color || "rgba(99, 102, 241, 0.85)";
                        bg = base.includes("rgba")
                          ? base.replace("0.85", isLight ? "0.16" : "0.24")
                          : isLight
                            ? "rgba(99, 102, 241, 0.14)"
                            : "rgba(99, 102, 241, 0.24)";
                        border = base.includes("rgba") ? base.replace("0.85", "0.55") : base;
                        text = isLight ? "#1e1b4b" : "#ffffff";
                      } else if (entry.palette) {
                        bg = isLight ? entry.palette.lightBg : entry.palette.bg;
                        border = isLight ? entry.palette.lightBorder : entry.palette.border;
                        text = isLight ? entry.palette.lightText : entry.palette.text;
                      }

                      return (
                        <motion.button
                          key={entry.id}
                          layout
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.16 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (entry.isCustom && entry.customEvent) {
                              onCustomEventClick(entry.customEvent);
                            } else if (entry.course) {
                              onCourseClick(entry.course);
                            }
                          }}
                          style={{
                            top,
                            height,
                            width: totalCols > 1 ? `calc(${widthPct}% - 4px)` : "calc(100% - 6px)",
                            left: totalCols > 1 ? `calc(${leftPct}% + 2px)` : "3px",
                            backgroundColor: bg,
                            borderColor: entry.hasClash ? "#ef4444" : border,
                            color: text,
                          }}
                          className={cn(
                            "schedule-card pointer-events-auto absolute z-[3] flex cursor-pointer flex-col justify-between overflow-hidden rounded-lg border px-2 py-1.5 text-left transition-shadow hover:z-20 hover:shadow-lg focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            entry.hasClash && "ring-1 ring-red-500"
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-1">
                            <span className="truncate font-mono text-[11px] font-bold">
                              {entry.codeOrTitle}
                            </span>
                            {entry.hasClash ? (
                              <span className="shrink-0 rounded bg-red-500 px-1 py-0.5 text-[9px] font-bold text-white">
                                CLASH
                              </span>
                            ) : entry.type === "lab" ? (
                              <span className="shrink-0 rounded bg-amber-500/25 px-1 py-0.5 text-[9px] font-bold">
                                LAB
                              </span>
                            ) : entry.type === "tutorial" ? (
                              <span className="shrink-0 rounded bg-emerald-500/25 px-1 py-0.5 text-[9px] font-bold">
                                TUT
                              </span>
                            ) : entry.type === "event" ? (
                              <span className="shrink-0 rounded bg-indigo-500/25 px-1 py-0.5 text-[9px] font-bold">
                                EVT
                              </span>
                            ) : null}
                          </div>

                          <p className="my-0.5 line-clamp-2 text-[10px] font-medium leading-tight opacity-90">
                            {entry.subtitle}
                          </p>

                          <div className="flex w-full items-center justify-between gap-1 font-mono text-[10px] opacity-85">
                            <span className="truncate" title={entry.venue}>
                              {entry.venue}
                            </span>
                            <span className="shrink-0 tabular-nums">{entry.start}</span>
                          </div>
                        </motion.button>
                      );
                    })}

                    {/* Hover Ghost Previews */}
                    {previews.map((p, i) => {
                      const top = geometry.timeToY(p.start, false) + 2;
                      const bottom = geometry.timeToY(p.end, true) - 2;
                      const height = Math.max(bottom - top, 36);
                      return (
                        <div
                          key={`preview-${p.code}-${day}-${i}`}
                          style={{
                            top,
                            height,
                            width: "calc(100% - 6px)",
                            left: "3px",
                          }}
                          className={cn(
                            "pointer-events-none absolute z-30 flex flex-col justify-between overflow-hidden rounded-lg border-[1.5px] border-dashed px-2 py-1.5 backdrop-blur-[1px]",
                            p.clashes
                              ? "border-red-500 bg-red-500/20 text-red-700 dark:text-red-100"
                              : "border-blue-500 bg-blue-500/20 text-blue-900 dark:text-blue-50"
                          )}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate font-mono text-[11px] font-bold">
                              {p.code}
                            </span>
                            <span
                              className={cn(
                                "shrink-0 rounded px-1 py-0.5 text-[9px] font-bold",
                                p.clashes ? "bg-red-500 text-white" : "bg-blue-500/30"
                              )}
                            >
                              {p.clashes ? "CLASH" : "PREVIEW"}
                            </span>
                          </div>
                          <p className="line-clamp-2 text-[10px] font-medium leading-tight opacity-90">
                            {p.name}
                          </p>
                          <div className="flex items-center justify-between font-mono text-[10px] opacity-85">
                            <span className="truncate">{p.venue}</span>
                            <span>{p.start}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
