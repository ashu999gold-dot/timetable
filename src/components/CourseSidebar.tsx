import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  FolderOpen,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { DEPARTMENTS, filterCourses } from "@/lib/schedule-math";
import { cn } from "@/lib/utils";
import type {
  AcademicMetrics,
  Course,
  CustomEventItem,
  SearchFilters,
  SelectedCourse,
} from "@/types/timetable";

interface CourseSidebarProps {
  semesterLabel: string;
  availableCourses: Course[];
  selectedCourses: SelectedCourse[];
  customEvents: CustomEventItem[];
  metrics: AcademicMetrics;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onAddCourse: (course: Course) => void;
  onRemoveCourse: (code: string) => void;
  onInspectCourse: (course: SelectedCourse) => void;
  onRemoveEvent: (id: string) => void;
  onHoverCourse: (course: Course | null) => void;
  onOpenAddEvent: () => void;
  onOpenDrafts: () => void;
  onOpenWorkload: () => void;
  onClearAll: () => void;
}

const LEVELS = [
  { label: "1st Yr", value: "1st Year" },
  { label: "2nd Yr", value: "2nd Year" },
  { label: "3rd/4th Yr", value: "3rd/4th Year" },
  { label: "PG", value: "Postgraduate" },
] as const;

export function CourseSidebar({
  semesterLabel,
  availableCourses,
  selectedCourses,
  customEvents,
  metrics,
  searchInputRef,
  onAddCourse,
  onRemoveCourse,
  onInspectCourse,
  onRemoveEvent,
  onHoverCourse,
  onOpenAddEvent,
  onOpenDrafts,
  onOpenWorkload,
  onClearAll,
}: CourseSidebarProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: "",
    dept: "all",
    level: "all",
    time: "all",
    special: "all",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [kbIndex, setKbIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedCodes = useMemo(
    () => new Set(selectedCourses.map((c) => c.code)),
    [selectedCourses]
  );

  const hasActiveFilter =
    filters.query.trim().length >= 1 ||
    filters.dept !== "all" ||
    filters.level !== "all" ||
    filters.time !== "all" ||
    filters.special !== "all";

  const results = useMemo(() => {
    if (!hasActiveFilter) return [];
    return filterCourses(availableCourses, filters).slice(0, 28);
  }, [availableCourses, filters, hasActiveFilter]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        onHoverCourse(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [onHoverCourse]);

  const handleSelectCourse = (course: Course) => {
    onHoverCourse(null);
    onAddCourse(course);
    setFilters((prev) => ({ ...prev, query: "" }));
    setDropdownOpen(false);
    setKbIndex(-1);
  };

  const resetQuickFilters = () => {
    setFilters((prev) => ({ ...prev, level: "all", time: "all", special: "all" }));
  };

  const allQuickInactive =
    filters.level === "all" && filters.time === "all" && filters.special === "all";

  return (
    <aside className="no-print relative z-20 min-w-0 lg:sticky lg:top-4">
      <MagicCard gradientSize={280} className="min-w-0 overflow-visible p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold tracking-tight text-foreground">Courses</h2>
          <Badge variant="default" className="font-mono text-[10px]">
            {semesterLabel}
          </Badge>
        </div>

        {/* Search with keyboard nav & live ghost preview */}
        <div ref={containerRef} className="relative mb-3">
          <div className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-subtle-foreground"
            />
            <Input
              ref={searchInputRef}
              value={filters.query}
              placeholder="Search code, title, instructor, slot... (/)"
              aria-label="Search courses by code, title, instructor, or slot"
              className="pl-9 pr-8"
              autoComplete="off"
              spellCheck={false}
              onFocus={() => {
                if (hasActiveFilter) setDropdownOpen(true);
              }}
              onChange={(e) => {
                const value = e.target.value;
                setFilters((prev) => ({ ...prev, query: value }));
                setDropdownOpen(true);
                setKbIndex(-1);
              }}
              onKeyDown={(e) => {
                if (!dropdownOpen || results.length === 0) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  const next = (kbIndex + 1) % results.length;
                  setKbIndex(next);
                  const item = results[next];
                  onHoverCourse(item && !selectedCodes.has(item.code) ? item : null);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  const prev = kbIndex <= 0 ? results.length - 1 : kbIndex - 1;
                  setKbIndex(prev);
                  const item = results[prev];
                  onHoverCourse(item && !selectedCodes.has(item.code) ? item : null);
                } else if (e.key === "Enter" && kbIndex >= 0 && results[kbIndex]) {
                  e.preventDefault();
                  handleSelectCourse(results[kbIndex]);
                } else if (e.key === "Escape") {
                  setDropdownOpen(false);
                  setKbIndex(-1);
                  onHoverCourse(null);
                }
              }}
            />
            {filters.query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setFilters((prev) => ({ ...prev, query: "" }));
                  setKbIndex(-1);
                  onHoverCourse(null);
                  if (
                    filters.dept === "all" &&
                    filters.level === "all" &&
                    filters.time === "all" &&
                    filters.special === "all"
                  ) {
                    setDropdownOpen(false);
                  }
                }}
                className="absolute right-2 rounded p-1 text-subtle-foreground transition-colors hover:bg-hover hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {dropdownOpen && hasActiveFilter && (
            <div
              role="listbox"
              aria-label="Course search results"
              className="absolute left-0 top-[calc(100%+6px)] z-40 max-h-[360px] w-full overflow-y-auto overscroll-contain rounded-xl border border-line-strong bg-surface shadow-2xl"
            >
              {results.length === 0 ? (
                <p className="px-3 py-5 text-center text-xs text-subtle-foreground">
                  No matching courses found in {semesterLabel}.
                </p>
              ) : (
                results.map((c, idx) => {
                  const alreadyAdded = selectedCodes.has(c.code);
                  const uniqueSlots = Array.from(
                    new Set(c.slots.map((s) => s.slot_code).filter(Boolean))
                  ).join(", ");
                  return (
                    <div
                      key={c.code}
                      role="option"
                      aria-selected={kbIndex === idx}
                      onMouseEnter={() => {
                        setKbIndex(idx);
                        if (!alreadyAdded) onHoverCourse(c);
                      }}
                      onMouseLeave={() => onHoverCourse(null)}
                      onClick={() => handleSelectCourse(c)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-2.5 border-b border-line px-3 py-2.5 last:border-b-0 transition-colors",
                        kbIndex === idx ? "bg-hover" : "hover:bg-hover"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs font-bold text-foreground">
                            {c.code}
                          </span>
                          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                            {c.ltpc || `${c.credits} Cr`}
                          </span>
                        </div>
                        <div className="truncate text-xs text-muted-foreground">{c.name}</div>
                        <div className="truncate text-[11px] text-subtle-foreground">
                          {c.instructor || "TBA"}
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="font-mono text-[10px] text-subtle-foreground">
                          {uniqueSlots || "TBA"}
                        </span>
                        <span
                          className={cn(
                            "rounded-md border px-2 py-0.5 text-[10px] font-semibold",
                            alreadyAdded
                              ? "border-line bg-elevated text-subtle-foreground"
                              : "border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                          )}
                        >
                          {alreadyAdded ? "Added" : "+ Add"}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Department & Quick Filters */}
        <div className="space-y-2 border-b border-line pb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-9 shrink-0 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
              Dept
            </span>
            <div className="flex gap-1 overflow-x-auto pb-0.5 pr-5 [mask-image:linear-gradient(to_right,#000_86%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {DEPARTMENTS.map((dept) => {
                const active = filters.dept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setFilters((prev) => ({ ...prev, dept }));
                      setDropdownOpen(true);
                    }}
                    className={cn(
                      "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                    )}
                  >
                    {dept === "all" ? "All" : dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-9 shrink-0 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
              Filter
            </span>
            <div className="flex gap-1 overflow-x-auto pb-0.5 pr-5 [mask-image:linear-gradient(to_right,#000_86%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                aria-pressed={allQuickInactive}
                onClick={resetQuickFilters}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                  allQuickInactive
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                )}
              >
                All
              </button>
              {LEVELS.map((lvl) => {
                const active = filters.level === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setFilters((prev) => ({
                        ...prev,
                        level: prev.level === lvl.value ? "all" : lvl.value,
                      }));
                      setDropdownOpen(true);
                    }}
                    className={cn(
                      "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                    )}
                  >
                    {lvl.label}
                  </button>
                );
              })}
              {(["morning", "afternoon"] as const).map((t) => {
                const active = filters.time === t;
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setFilters((prev) => ({
                        ...prev,
                        time: prev.time === t ? "all" : t,
                      }));
                      setDropdownOpen(true);
                    }}
                    className={cn(
                      "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize transition-colors",
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                    )}
                  >
                    {t}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={filters.special === "minor"}
                onClick={() => {
                  setFilters((prev) => ({
                    ...prev,
                    special: prev.special === "minor" ? "all" : "minor",
                  }));
                  setDropdownOpen(true);
                }}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                  filters.special === "minor"
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                )}
              >
                Minors
              </button>
              <button
                type="button"
                aria-pressed={filters.special === "elective"}
                onClick={() => {
                  setFilters((prev) => ({
                    ...prev,
                    special: prev.special === "elective" ? "all" : "elective",
                  }));
                  setDropdownOpen(true);
                }}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                  filters.special === "elective"
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-elevated text-muted-foreground hover:border-line-strong hover:text-foreground"
                )}
              >
                HSS/BS
              </button>
            </div>
          </div>
        </div>

        {/* Selected Courses & Live Credit Summary */}
        <div className="pt-3.5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h3 className="text-[13px] font-bold text-foreground">
              Selected{" "}
              <span className="font-mono text-xs font-medium text-subtle-foreground">
                ({metrics.courseCount})
              </span>
            </h3>
            <div className="inline-flex items-center gap-1.5">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                <strong className="text-foreground">
                  <NumberTicker value={metrics.totalCredits} decimals={1} />
                </strong>{" "}
                Cr
              </span>
              <Badge variant={metrics.loadBadgeVariant}>{metrics.loadStatus}</Badge>
            </div>
          </div>

          <div className="max-h-[300px] space-y-1.5 overflow-y-auto pr-0.5">
            {selectedCourses.length === 0 && customEvents.length === 0 ? (
              <p className="rounded-lg border border-dashed border-line px-3 py-5 text-center text-xs text-subtle-foreground">
                No courses added yet. Search above, press{" "}
                <kbd className="rounded border border-line bg-elevated px-1 font-mono text-[10px]">
                  /
                </kbd>
                , or click any empty slot on the grid.
              </p>
            ) : (
              <>
                {selectedCourses.map((c) => (
                  <div
                    key={c.code}
                    role="button"
                    tabIndex={0}
                    onClick={() => onInspectCourse(c)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onInspectCourse(c);
                      }
                    }}
                    style={{ borderLeftColor: c.palette.accent }}
                    className="group flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-line border-l-[3px] bg-elevated px-2.5 py-2 transition-colors hover:border-line-strong hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-foreground">
                          {c.code}
                        </span>
                        <span className="text-[11px] font-medium text-subtle-foreground">
                          {c.credits} Cr
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-muted-foreground">{c.name}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${c.code}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveCourse(c.code);
                      }}
                      className="rounded p-1 text-subtle-foreground transition-colors hover:bg-red-500/15 hover:text-red-500 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

                {customEvents.map((evt) => (
                  <div
                    key={evt.id}
                    style={{ borderLeftColor: evt.color }}
                    className="flex items-center justify-between gap-2 rounded-lg border border-line border-l-[3px] bg-elevated px-2.5 py-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-xs font-bold text-foreground">
                          {evt.title}
                        </span>
                        <span className="text-[10px] font-semibold text-accent">Event</span>
                      </div>
                      <p className="truncate font-mono text-[11px] text-muted-foreground">
                        {evt.days.map((d) => d.slice(0, 3)).join(", ")} · {evt.start}–{evt.end}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${evt.title}`}
                      onClick={() => onRemoveEvent(evt.id)}
                      className="rounded p-1 text-subtle-foreground transition-colors hover:bg-red-500/15 hover:text-red-500 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-3.5 grid grid-cols-2 gap-1.5 border-t border-line pt-3">
          <Button variant="secondary" size="sm" onClick={onOpenAddEvent}>
            <Plus className="h-3.5 w-3.5" />
            Add Event
          </Button>
          <Button variant="secondary" size="sm" onClick={onOpenDrafts}>
            <FolderOpen className="h-3.5 w-3.5" />
            Drafts
          </Button>
          <Button variant="secondary" size="sm" onClick={onOpenWorkload}>
            <BarChart3 className="h-3.5 w-3.5" />
            Workload
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onClearAll}
            disabled={selectedCourses.length === 0 && customEvents.length === 0}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </MagicCard>
    </aside>
  );
}
