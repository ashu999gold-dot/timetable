import { useState } from "react";
import { Save, Trash2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { detectConflicts } from "@/lib/schedule-math";
import type { ScheduleDraft } from "@/types/timetable";

interface DraftsModalProps {
  open: boolean;
  drafts: ScheduleDraft[];
  onOpenChange: (open: boolean) => void;
  onSaveDraft: (name: string) => void;
  onLoadDraft: (draft: ScheduleDraft) => void;
  onDeleteDraft: (id: string) => void;
}

export function DraftsModal({
  open,
  drafts,
  onOpenChange,
  onSaveDraft,
  onLoadDraft,
  onDeleteDraft,
}: DraftsModalProps) {
  const [name, setName] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveDraft(name);
    setName("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Saved Drafts</DialogTitle>
          <DialogDescription>
            Save, compare credits &amp; clashes, and switch between alternate schedules.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSave} className="flex gap-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Option A, Light Load, Minor Track"
            aria-label="Draft name"
          />
          <Button type="submit" variant="default">
            <Save className="h-3.5 w-3.5" />
            Save Current
          </Button>
        </form>

        <div className="max-h-[320px] space-y-2 overflow-y-auto pr-0.5">
          {drafts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line px-4 py-7 text-center text-xs text-subtle-foreground">
              No saved drafts yet. Save your current schedule above to compare options.
            </p>
          ) : (
            [...drafts].reverse().map((d) => {
              const totalCredits = d.courses.reduce(
                (sum, c) => sum + (Number(c.credits) || 0),
                0
              );
              const clashCount = detectConflicts(d.courses, d.events).length;
              const dateLabel = new Date(d.date).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-elevated px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold text-foreground">{d.name}</span>
                      <Badge variant="default">
                        {d.sem === "sem2" ? "Sem-II" : "Sem-I"}
                      </Badge>
                      <Badge variant={clashCount > 0 ? "danger" : "success"}>
                        {clashCount > 0 ? `${clashCount} clash` : "Clash-free"}
                      </Badge>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-subtle-foreground">
                      {d.courses.length} courses · {totalCredits.toFixed(1)} Cr ·{" "}
                      {d.events.length} events · {dateLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="default"
                      size="xs"
                      onClick={() => {
                        onLoadDraft(d);
                        onOpenChange(false);
                      }}
                    >
                      Load
                    </Button>
                    <Button
                      variant="danger"
                      size="xs"
                      aria-label={`Delete draft ${d.name}`}
                      onClick={() => onDeleteDraft(d.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
