import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { findCoursesForSlot } from "@/lib/schedule-math";
import type {
  Course,
  CustomEventItem,
  DayName,
  SelectedCourse,
} from "@/types/timetable";

export interface SlotExplorerTarget {
  day: DayName;
  start: string;
  end: string;
  slotCode: string;
}

interface SlotExplorerSheetProps {
  target: SlotExplorerTarget | null;
  availableCourses: Course[];
  selectedCourses: SelectedCourse[];
  customEvents: CustomEventItem[];
  onClose: () => void;
  onAddCourse: (course: Course) => void;
  onHoverCourse: (course: Course | null) => void;
}

export function SlotExplorerSheet({
  target,
  availableCourses,
  selectedCourses,
  customEvents,
  onClose,
  onAddCourse,
  onHoverCourse,
}: SlotExplorerSheetProps) {
  const [filter, setFilter] = useState("");

  const matching = useMemo(() => {
    if (!target) return [];
    const clashFree = findCoursesForSlot(
      target.day,
      target.start,
      availableCourses,
      selectedCourses,
      customEvents
    );
    const q = filter.trim().toLowerCase();
    if (!q) return clashFree;
    return clashFree.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.dept.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
    );
  }, [target, availableCourses, selectedCourses, customEvents, filter]);

  return (
    <Sheet
      open={target !== null}
      onOpenChange={(open) => {
        if (!open) {
          onHoverCourse(null);
          setFilter("");
          onClose();
        }
      }}
    >
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-base font-bold">
            {target?.slotCode ? `Slot ${target.slotCode}` : "Available Courses"}
          </SheetTitle>
          <SheetDescription className="font-mono text-xs text-muted-foreground">
            {target ? `${target.day} · ${target.start} – ${target.end}` : ""}
          </SheetDescription>
        </SheetHeader>

        <Input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter clash-free courses in this slot..."
          aria-label="Filter courses in this slot"
        />

        <div className="flex-1 space-y-2 overflow-y-auto pr-0.5">
          {matching.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-xs text-subtle-foreground">
              No clash-free courses offered in this slot match your filter.
            </p>
          ) : (
            matching.map((c) => {
              const venue =
                c.slots.find((s) => s.day === target?.day)?.venue || "TBA";
              return (
                <div
                  key={c.code}
                  onMouseEnter={() => onHoverCourse(c)}
                  onMouseLeave={() => onHoverCourse(null)}
                  className="flex items-center justify-between gap-2.5 rounded-xl border border-line bg-elevated px-3 py-2.5 transition-colors hover:border-line-strong hover:bg-hover"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold">{c.code}</span>
                      <span className="text-[11px] text-subtle-foreground">
                        {c.credits} Cr
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{c.name}</p>
                    <p className="truncate text-[11px] text-subtle-foreground">
                      {c.instructor || "TBA"} · {venue}
                    </p>
                  </div>
                  <Button
                    variant="default"
                    size="xs"
                    onClick={() => {
                      onHoverCourse(null);
                      onAddCourse(c);
                    }}
                  >
                    <Plus className="h-3 w-3" />
                    Add
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
