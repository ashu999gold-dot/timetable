import { Command } from "cmdk";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Course } from "@/types/timetable";

interface CommandPaletteProps {
  open: boolean;
  courses: Course[];
  selectedCodes: Set<string>;
  semesterLabel: string;
  onOpenChange: (open: boolean) => void;
  onSelectCourse: (course: Course) => void;
  onHoverCourse: (course: Course | null) => void;
}

export function CommandPalette({
  open,
  courses,
  selectedCodes,
  semesterLabel,
  onOpenChange,
  onSelectCourse,
  onHoverCourse,
}: CommandPaletteProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) onHoverCourse(null);
      }}
    >
      <DialogContent className="max-w-xl overflow-hidden p-0 gap-0" hideClose>
        <DialogTitle className="sr-only">Quick Find Courses</DialogTitle>
        <DialogDescription className="sr-only">
          Search and add IITGN courses for {semesterLabel}
        </DialogDescription>
        <Command className="flex w-full flex-col bg-surface text-foreground">
          <div className="flex items-center border-b border-line px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-subtle-foreground" />
            <Command.Input
              autoFocus
              placeholder={`Quick find course in ${semesterLabel}...`}
              className="h-11 w-full bg-transparent text-sm text-foreground placeholder:text-subtle-foreground focus:outline-none"
            />
          </div>
          <Command.List className="max-h-[360px] overflow-y-auto p-1.5">
            <Command.Empty className="py-8 text-center text-xs text-subtle-foreground">
              No matching courses found.
            </Command.Empty>
            <Command.Group
              heading={semesterLabel}
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle-foreground"
            >
              {courses.map((c) => {
                const added = selectedCodes.has(c.code);
                const slotText = Array.from(
                  new Set(c.slots.map((s) => s.slot_code).filter(Boolean))
                ).join(", ");
                return (
                  <Command.Item
                    key={c.code}
                    value={`${c.code} ${c.name} ${c.instructor} ${slotText}`}
                    onMouseEnter={() => {
                      if (!added) onHoverCourse(c);
                    }}
                    onMouseLeave={() => onHoverCourse(null)}
                    onSelect={() => {
                      onHoverCourse(null);
                      onSelectCourse(c);
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors data-[selected=true]:bg-hover"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-foreground">{c.code}</span>
                        <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                          {c.ltpc || `${c.credits} Cr`}
                        </span>
                      </div>
                      <p className="truncate text-muted-foreground">{c.name}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden font-mono text-[10px] text-subtle-foreground sm:inline">
                        {slotText || "TBA"}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10px] font-semibold",
                          added
                            ? "border-line bg-elevated text-subtle-foreground"
                            : "border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                        )}
                      >
                        {added ? "Added" : <><Plus className="h-2.5 w-2.5" /> Add</>}
                      </span>
                    </div>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between border-t border-line px-3 py-2 text-[10px] text-subtle-foreground">
            <span>Use ↑ ↓ to navigate · Enter to add</span>
            <span>Esc to close</span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
