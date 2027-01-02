import { AlertTriangle, ArrowRightLeft } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { findConflictResolutions } from "@/lib/schedule-math";
import type {
  ConflictItem,
  Course,
  CustomEventItem,
  SelectedCourse,
} from "@/types/timetable";

interface ConflictBannerProps {
  conflicts: ConflictItem[];
  onResolve: (conflict: ConflictItem) => void;
}

export function ConflictBanner({ conflicts, onResolve }: ConflictBannerProps) {
  if (conflicts.length === 0) return null;

  return (
    <div
      id="clash-banner"
      role="alert"
      className="no-print relative overflow-hidden rounded-2xl border border-red-500/35 bg-red-500/[0.07] p-3.5"
    >
      <BorderBeam colorFrom="rgba(239, 68, 68, 0.85)" durationSec={7} />
      <div className="relative z-10">
      <div className="mb-2.5 flex items-center gap-2.5">
        <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-red-500" />
        <div>
          <strong className="block text-[13px] font-bold text-red-600 dark:text-red-400">
            Schedule Clash Detected ({conflicts.length})
          </strong>
          <p className="text-[11px] text-muted-foreground">
            Selected courses or personal events overlap on the same day.
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        {conflicts.map((c, idx) => (
          <div
            key={`${c.course1}-${c.course2}-${c.day}-${c.slot1Start}-${idx}`}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-500/25 bg-surface px-3 py-2 text-xs"
          >
            <div>
              <strong>{c.course1}</strong> overlaps with <strong>{c.course2}</strong> on{" "}
              <strong>{c.day}</strong>{" "}
              <span className="font-mono text-[11px] text-muted-foreground">({c.time1})</span>
            </div>
            <Button variant="default" size="xs" onClick={() => onResolve(c)}>
              <ArrowRightLeft className="h-3 w-3" />
              Resolve
            </Button>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}

interface ConflictResolverModalProps {
  conflict: ConflictItem | null;
  availableCourses: Course[];
  selectedCourses: SelectedCourse[];
  customEvents: CustomEventItem[];
  onClose: () => void;
  onSwapCourse: (oldCode: string, nextCourse: Course) => void;
  onDropCourse: (code: string) => void;
}

export function ConflictResolverModal({
  conflict,
  availableCourses,
  selectedCourses,
  customEvents,
  onClose,
  onSwapCourse,
  onDropCourse,
}: ConflictResolverModalProps) {
  const renderSection = (code: string) => {
    const isCourse = selectedCourses.some((c) => c.code === code);
    if (!isCourse) return null;
    const res = findConflictResolutions(
      code,
      availableCourses,
      selectedCourses,
      customEvents
    );
    const current = selectedCourses.find((c) => c.code === code);

    return (
      <div key={code} className="space-y-2.5 rounded-xl border border-line bg-elevated p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-foreground">Options for {code}</h3>
          <Button
            variant="danger"
            size="xs"
            onClick={() => {
              onDropCourse(code);
              onClose();
            }}
          >
            Drop {code}
          </Button>
        </div>

        {res.sections.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-muted-foreground">
              Clash-free alternate sections
            </p>
            {res.sections.map((s) => (
              <div
                key={s.code}
                className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-2.5 py-2 text-xs"
              >
                <div className="min-w-0">
                  <strong className="font-mono">{s.code}</strong>{" "}
                  <span className="text-muted-foreground">{s.name}</span>
                  <div className="font-mono text-[10px] text-subtle-foreground">
                    {s.slots.map((sl) => `${sl.day.slice(0, 3)} ${sl.start}`).join(" · ")}
                  </div>
                </div>
                <Button
                  variant="default"
                  size="xs"
                  onClick={() => {
                    onSwapCourse(code, s);
                    onClose();
                  }}
                >
                  Swap
                </Button>
              </div>
            ))}
          </div>
        )}

        {res.alternatives.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-muted-foreground">
              Clash-free {current?.dept} electives
            </p>
            {res.alternatives.map((alt) => (
              <div
                key={alt.code}
                className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-2.5 py-2 text-xs"
              >
                <div className="min-w-0">
                  <strong className="font-mono">{alt.code}</strong>{" "}
                  <span className="text-muted-foreground">
                    {alt.name} ({alt.credits} Cr)
                  </span>
                  <div className="font-mono text-[10px] text-subtle-foreground">
                    {alt.slots.map((sl) => `${sl.day.slice(0, 3)} ${sl.start}`).join(" · ")}
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="xs"
                  onClick={() => {
                    onSwapCourse(code, alt);
                    onClose();
                  }}
                >
                  Replace
                </Button>
              </div>
            ))}
          </div>
        )}

        {res.sections.length === 0 && res.alternatives.length === 0 && (
          <p className="text-xs text-subtle-foreground">
            No clash-free alternates in the same department/level found. You can drop {code} or
            adjust the conflicting item.
          </p>
        )}
      </div>
    );
  };

  return (
    <Dialog open={conflict !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Resolve Schedule Clash</DialogTitle>
          {conflict && (
            <DialogDescription>
              {conflict.course1} and {conflict.course2} overlap on {conflict.day} (
              {conflict.time1}).
            </DialogDescription>
          )}
        </DialogHeader>
        {conflict && (
          <div className="space-y-3">
            {renderSection(conflict.course1)}
            {conflict.type === "course-course" && renderSection(conflict.course2)}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
