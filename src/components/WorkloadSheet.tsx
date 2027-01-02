import { Badge } from "@/components/ui/badge";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { DAYS } from "@/lib/schedule-math";
import type { ScheduleAnalysis } from "@/types/timetable";

interface WorkloadSheetProps {
  open: boolean;
  analysis: ScheduleAnalysis;
  onOpenChange: (open: boolean) => void;
}

export function WorkloadSheet({ open, analysis, onOpenChange }: WorkloadSheetProps) {
  const metrics = analysis.metrics;
  const maxHours = metrics
    ? Math.max(...DAYS.map((d) => metrics.dayWorkload[d].hours), 1)
    : 1;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-base font-bold">Workload &amp; Free Gaps</SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            LTPC credits, weekly contact hours, daily balance, and open study gaps
          </SheetDescription>
        </SheetHeader>

        {!analysis.hasSchedule || !metrics ? (
          <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-xs text-subtle-foreground">
            {analysis.message || "Add courses to see workload calculations."}
          </p>
        ) : (
          <div className="space-y-3.5 pb-4">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-line bg-elevated p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                  Credits
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-bold tabular-nums">
                    <NumberTicker value={metrics.totalCredits} decimals={1} />
                  </span>
                  <Badge variant={metrics.loadBadgeVariant}>{metrics.loadStatus}</Badge>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{metrics.loadAdvice}</p>
              </div>

              <div className="rounded-xl border border-line bg-elevated p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                  Contact Hours
                </p>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                  <NumberTicker value={metrics.weeklyContactHours} decimals={1} />
                  <span className="ml-1 text-xs font-normal text-muted-foreground">hrs/wk</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  L:{metrics.totalLectureHrs} · T:{metrics.totalTutorialHrs} · P:{metrics.totalLabHrs}
                </p>
              </div>
            </div>

            {/* Daily Contact Hours Chart */}
            <div className="rounded-xl border border-line bg-elevated p-3.5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                Daily Classroom Hours
              </p>
              <div className="flex h-28 items-end gap-3">
                {DAYS.map((day) => {
                  const data = metrics.dayWorkload[day];
                  const pct = Math.round((data.hours / maxHours) * 100);
                  const color =
                    data.hours === 0
                      ? "var(--border-strong)"
                      : data.hours <= 3
                        ? "#10b981"
                        : data.hours <= 5
                          ? "#3b82f6"
                          : "#ef4444";
                  return (
                    <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                        {data.hours}h
                      </span>
                      <div
                        style={{
                          height: `${Math.max(pct, 5)}%`,
                          backgroundColor: color,
                        }}
                        className="w-full max-w-[36px] rounded-t-md transition-all"
                        title={`${day}: ${data.hours}h (${data.classes} sessions)`}
                      />
                      <span className="font-mono text-[10px] font-semibold text-subtle-foreground">
                        {day.slice(0, 3)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Free Half-Days */}
            {analysis.freeWindows && analysis.freeWindows.length > 0 && (
              <div className="rounded-xl border border-line bg-elevated p-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                  Free Half-Days ({analysis.freeWindows.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.freeWindows.map((fw, i) => (
                    <Badge key={i} variant="success">
                      {fw.day.slice(0, 3)} · {fw.period}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Open Gaps */}
            {analysis.studyBlocks && analysis.studyBlocks.length > 0 && (
              <div className="rounded-xl border border-line bg-elevated p-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                  Open Study Gaps (&ge; 45m)
                </p>
                <div className="space-y-1.5">
                  {analysis.studyBlocks.slice(0, 6).map((b, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-line bg-surface px-2.5 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between font-mono font-semibold">
                        <span>
                          {b.day.slice(0, 3)} {b.start}–{b.end}
                        </span>
                        <span className="text-accent">{b.durationStr}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        Between {b.afterCourse} and {b.beforeCourse}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Consecutive class stretches */}
            {analysis.fatigueAlerts && analysis.fatigueAlerts.length > 0 && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/[0.06] p-3">
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-red-500">
                  Back-to-Back Stretches
                </p>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {analysis.fatigueAlerts.map((a, idx) => (
                    <li key={idx}>
                      <strong className="text-foreground">{a.day}:</strong> {a.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Department Credits */}
            <div className="rounded-xl border border-line bg-elevated p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-subtle-foreground">
                Credits by Department
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(metrics.deptBreakdown)
                  .sort((a, b) => b[1] - a[1])
                  .map(([dept, cred]) => (
                    <span
                      key={dept}
                      className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px]"
                    >
                      <strong>{dept}</strong> <span className="text-muted-foreground">{cred} Cr</span>
                    </span>
                  ))}
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
