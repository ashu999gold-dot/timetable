import { motion } from "motion/react";
import { CalendarRange, Contrast, Moon, Printer, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SemesterInfo, ThemeMode } from "@/types/timetable";

interface HeaderProps {
  semesters: SemesterInfo[];
  currentSemId: string;
  sourceUpdatedAt?: string | null;
  updatedAt: string;
  theme: ThemeMode;
  onSelectSemester: (semId: string) => void;
  onSelectTheme: (theme: ThemeMode) => void;
  onOpenCommand: () => void;
  onPrint: () => void;
}

function formatSyncDate(iso?: string | null): { text: string; isStale: boolean } {
  if (!iso) return { text: "2026–27 Catalog", isStale: false };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { text: "2026–27 Catalog", isStale: false };
  const ageDays = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
  return {
    text: `Sheet ${d.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    })}`,
    isStale: ageDays > 3,
  };
}

export function Header({
  semesters,
  currentSemId,
  sourceUpdatedAt,
  updatedAt,
  theme,
  onSelectSemester,
  onSelectTheme,
  onOpenCommand,
  onPrint,
}: HeaderProps) {
  const orderedSemesters = [...semesters].sort((a, b) =>
    a.id === "sem2" ? -1 : b.id === "sem2" ? 1 : a.id.localeCompare(b.id)
  );
  const effectiveDate = sourceUpdatedAt || updatedAt;
  const syncStatus = formatSyncDate(effectiveDate);
  const showAmber = currentSemId === "sem2" && syncStatus.isStale;

  const themes: { id: ThemeMode; label: string; Icon: typeof Moon }[] = [
    { id: "dark", label: "Dark Slate theme", Icon: Moon },
    { id: "light", label: "Light theme", Icon: Sun },
    { id: "oled", label: "OLED Black theme", Icon: Contrast },
  ];

  return (
    <header className="no-print relative mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-1px] after:mx-auto after:h-px after:w-2/5 after:bg-gradient-to-r after:from-transparent after:via-accent/55 after:to-transparent">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#schedule-heading"
          className="sr-only rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100]"
        >
          Skip to weekly schedule
        </a>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent text-white shadow-sm"
          >
            <CalendarRange className="h-[19px] w-[19px]" strokeWidth={2} />
          </span>
          <div className="leading-tight">
            <h1 className="text-[19px] font-bold tracking-tight text-foreground">
              SlotSync
            </h1>
            <span className="block text-[11px] font-medium text-muted-foreground">
              IIT Gandhinagar Timetable
            </span>
          </div>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
            showAmber
              ? "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400"
              : "border-line bg-elevated text-muted-foreground"
          )}
          title={
            showAmber
              ? `Source Excel last updated: ${effectiveDate}. Last CI rebuild: ${updatedAt}.`
              : `Source Excel: ${effectiveDate}`
          }
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              showAmber ? "bg-amber-500" : "bg-emerald-500"
            )}
            aria-hidden="true"
          />
          {syncStatus.text}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenCommand}
          className="h-8.5 gap-2 text-muted-foreground hover:text-foreground"
          aria-label="Open quick course command palette"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Quick Find</span>
          <kbd className="hidden rounded border border-line bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-subtle-foreground md:inline">
            Ctrl K
          </kbd>
        </Button>

        <div
          className="inline-flex items-center rounded-lg border border-line bg-surface p-0.5"
          role="group"
          aria-label="Semester"
        >
          {orderedSemesters.map((sem) => {
            const active = sem.id === currentSemId;
            const shortLabel = sem.id === "sem2" ? "Sem-II (2026–27)" : "Sem-I (2026–27)";
            return (
              <button
                key={sem.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectSemester(sem.id)}
                className={cn(
                  "relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active ? "text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="active-sem-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-accent"
                  />
                )}
                <span className="relative z-10">{shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex items-center rounded-lg border border-line bg-surface p-0.5"
          role="group"
          aria-label="Color theme"
        >
          {themes.map(({ id, label, Icon }) => {
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={active}
                onClick={() => onSelectTheme(id)}
                className={cn(
                  "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-hover text-foreground"
                    : "text-subtle-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={onPrint}
          title="Print timetable (Ctrl+P)"
          aria-label="Print timetable"
        >
          <Printer className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
