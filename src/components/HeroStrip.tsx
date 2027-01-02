import { motion } from "motion/react";
import { AlertTriangle, CalendarCheck2, CheckCircle2, Clock } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";
import type { AcademicMetrics, ConflictItem, TimeSlotRow } from "@/types/timetable";

interface HeroStripProps {
  semesterId: string;
  semesterLabel: string;
  catalogCount: number;
  metrics: AcademicMetrics;
  conflicts: ConflictItem[];
  lunchFree: boolean;
  baseSlots: TimeSlotRow[];
  sourceUpdatedAt?: string | null;
  onJumpToClashes?: () => void;
}

function formatSourceDate(iso?: string | null): { label: string; isStale: boolean } {
  if (!iso) return { label: "Official workbook", isStale: false };
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return { label: "Official workbook", isStale: false };
  const diffDays = (Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24);
  return {
    label: parsed.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    isStale: diffDays > 3,
  };
}

export function HeroStrip({
  semesterId,
  semesterLabel,
  catalogCount,
  metrics,
  conflicts,
  lunchFree,
  baseSlots,
  sourceUpdatedAt,
  onJumpToClashes,
}: HeroStripProps) {
  const hasCourses = metrics.courseCount > 0;
  const hasClashes = conflicts.length > 0;
  const source = formatSourceDate(sourceUpdatedAt);
  const showStaleNote = semesterId === "sem2" && source.isStale;

  const breakSlot = baseSlots.find((s) => s.isBreak);
  const firstStart = baseSlots[0]?.start || "08:30";
  const lastEnd = baseSlots[baseSlots.length - 1]?.end || "18:50";
  const timingSummary = breakSlot
    ? `${firstStart}–${lastEnd} IST · Lunch ${breakSlot.start}–${breakSlot.end}`
    : `${firstStart}–${lastEnd} IST`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="no-print mb-4"
    >
      <MagicCard
        gradientSize={340}
        className="bg-surface/90 backdrop-blur-[2px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_90%_at_0%_0%,var(--accent-soft),transparent_70%)]"
        />
        <BorderBeam
          durationSec={12}
          colorFrom={hasClashes ? "rgba(239, 68, 68, 0.7)" : "var(--accent)"}
        />

        <div className="relative flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          {/* Status Summary */}
          <div className="flex min-w-0 items-start gap-3 sm:items-center">
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border sm:mt-0",
                hasClashes
                  ? "border-red-500/35 bg-red-500/12 text-red-500"
                  : hasCourses
                    ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-500"
                    : "border-accent-border bg-accent-soft text-accent"
              )}
            >
              {hasClashes ? (
                <AlertTriangle className="h-[18px] w-[18px]" />
              ) : hasCourses ? (
                <CheckCircle2 className="h-[18px] w-[18px]" />
              ) : (
                <CalendarCheck2 className="h-[18px] w-[18px]" />
              )}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {hasClashes ? (
                  <button
                    type="button"
                    onClick={onJumpToClashes}
                    className="cursor-pointer text-left text-[13.5px] font-bold tracking-tight text-red-600 hover:underline dark:text-red-400"
                  >
                    {conflicts.length} clash{conflicts.length === 1 ? "" : "es"} across{" "}
                    {metrics.courseCount} course{metrics.courseCount === 1 ? "" : "s"}
                  </button>
                ) : hasCourses ? (
                  <p className="text-[13.5px] font-bold tracking-tight text-foreground">
                    No clashes between your {metrics.courseCount} course
                    {metrics.courseCount === 1 ? "" : "s"}
                    {lunchFree ? (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        , and time for lunch every day
                      </span>
                    ) : (
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {" "}
                        · lunch overlap present
                      </span>
                    )}
                  </p>
                ) : (
                  <p className="text-[13.5px] font-bold tracking-tight text-foreground">
                    {semesterLabel}{" "}
                    <span className="font-medium text-muted-foreground">
                      · A1–P2 interactive schedule builder
                    </span>
                  </p>
                )}

                {showStaleNote && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-400"
                    title={`Last timetable_sem2.xlsx commit from Google Sheets was ${source.label}. Check Apps Script triggers or upload the newest workbook.`}
                  >
                    <Clock className="h-2.5 w-2.5" />
                    Sheet: {source.label}
                  </span>
                )}
              </div>

              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11.5px] text-muted-foreground">
                <span className="font-mono tabular-nums">{timingSummary}</span>
                <span aria-hidden="true" className="text-subtle-foreground">
                  ·
                </span>
                <span>
                  {showStaleNote
                    ? "Displaying committed Dec 25 workbook slots (re-sync pending)"
                    : `Workbook updated ${source.label}`}
                </span>
              </p>
            </div>
          </div>

          {/* Crisp Tabular KPI Strip */}
          <dl className="grid shrink-0 grid-cols-4 divide-x divide-line rounded-xl border border-line bg-elevated/80 px-1 py-1.5 sm:flex sm:items-center sm:px-1.5">
            <div className="px-2.5 text-center sm:px-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-subtle-foreground">
                Catalog
              </dt>
              <dd className="font-mono text-[14px] font-bold text-foreground tabular-nums">
                <NumberTicker value={catalogCount} decimals={0} />
              </dd>
            </div>
            <div className="px-2.5 text-center sm:px-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-subtle-foreground">
                Courses
              </dt>
              <dd className="font-mono text-[14px] font-bold text-foreground tabular-nums">
                <NumberTicker value={metrics.courseCount} decimals={0} />
              </dd>
            </div>
            <div className="px-2.5 text-center sm:px-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-subtle-foreground">
                Credits
              </dt>
              <dd className="font-mono text-[14px] font-bold text-accent tabular-nums">
                <NumberTicker value={metrics.totalCredits} decimals={1} />
              </dd>
            </div>
            <div className="px-2.5 text-center sm:px-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-subtle-foreground">
                Hrs/wk
              </dt>
              <dd className="font-mono text-[14px] font-bold text-foreground tabular-nums">
                <NumberTicker value={metrics.weeklyContactHours} decimals={1} />
              </dd>
            </div>
          </dl>
        </div>
      </MagicCard>
    </motion.div>
  );
}
