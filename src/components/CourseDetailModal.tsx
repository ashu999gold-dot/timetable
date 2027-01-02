import { ExternalLink, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getSafeHttpUrl } from "@/lib/security";
import type { SelectedCourse } from "@/types/timetable";

interface CourseDetailModalProps {
  course: SelectedCourse | null;
  onClose: () => void;
  onRemove: (code: string) => void;
}

export function CourseDetailModal({
  course,
  onClose,
  onRemove,
}: CourseDetailModalProps) {
  const safePlanUrl = course ? getSafeHttpUrl(course.course_plan) : null;

  return (
    <Dialog open={course !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {course && (
          <>
            <DialogHeader>
              <div className="mb-1">
                <Badge variant="default" className="font-mono">
                  {course.dept}
                </Badge>
              </div>
              <DialogTitle className="font-mono text-lg">{course.code}</DialogTitle>
              <DialogDescription className="text-sm font-medium text-muted-foreground">
                {course.name}
              </DialogDescription>
            </DialogHeader>

            <dl className="divide-y divide-line text-xs">
              <div className="flex justify-between gap-4 py-2">
                <dt className="font-semibold text-subtle-foreground">Structure (L-T-P-C)</dt>
                <dd className="text-right font-mono text-foreground">
                  {course.ltpc || "-"} ({course.credits} Cr)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="font-semibold text-subtle-foreground">Instructors</dt>
                <dd className="text-right text-foreground">{course.instructor || "TBA"}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="font-semibold text-subtle-foreground">Level</dt>
                <dd className="text-right text-foreground">{course.level}</dd>
              </div>
              {course.prereq && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold text-subtle-foreground">Prerequisites</dt>
                  <dd className="text-right text-foreground">{course.prereq}</dd>
                </div>
              )}
              {course.minor && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold text-subtle-foreground">Minor</dt>
                  <dd className="text-right text-foreground">{course.minor}</dd>
                </div>
              )}
              {course.hss_bs && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold text-subtle-foreground">Classification</dt>
                  <dd className="text-right text-foreground">{course.hss_bs}</dd>
                </div>
              )}
              {course.remarks && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold text-subtle-foreground">Remarks</dt>
                  <dd className="text-right text-foreground">{course.remarks}</dd>
                </div>
              )}
              {course.course_plan && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="font-semibold text-subtle-foreground">Course Plan</dt>
                  <dd className="text-right text-foreground">
                    {safePlanUrl ? (
                      <a
                        href={safePlanUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                      >
                        Open Syllabus
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span>{course.course_plan}</span>
                    )}
                  </dd>
                </div>
              )}
            </dl>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-subtle-foreground">
                Scheduled Sessions
              </p>
              <div className="overflow-hidden rounded-lg border border-line bg-elevated">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-line text-[10px] uppercase tracking-wider text-subtle-foreground">
                    <tr>
                      <th scope="col" className="px-2.5 py-2">Day</th>
                      <th scope="col" className="px-2.5 py-2">Time</th>
                      <th scope="col" className="px-2.5 py-2">Type</th>
                      <th scope="col" className="px-2.5 py-2">Venue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {course.slots.map((s, i) => (
                      <tr key={`${s.day}-${s.start}-${s.type}-${i}`}>
                        <td className="px-2.5 py-1.5 font-semibold">{s.day}</td>
                        <td className="px-2.5 py-1.5 font-mono tabular-nums">
                          {s.start} – {s.end}
                        </td>
                        <td className="px-2.5 py-1.5 uppercase text-[10px] font-semibold">
                          {s.type}
                        </td>
                        <td className="px-2.5 py-1.5">{s.venue || "TBA"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <DialogFooter>
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  onRemove(course.code);
                  onClose();
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove Course
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
