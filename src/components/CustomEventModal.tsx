import { useState } from "react";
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
import { DAYS, EVENT_COLOR_PRESETS, compareTime } from "@/lib/schedule-math";
import { sanitizeColor } from "@/lib/security";
import { cn } from "@/lib/utils";
import type { CustomEventItem, DayName } from "@/types/timetable";

interface CustomEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddEvent: (event: CustomEventItem) => void;
}

export function CustomEventModal({
  open,
  onOpenChange,
  onAddEvent,
}: CustomEventModalProps) {
  const [title, setTitle] = useState("");
  const [days, setDays] = useState<DayName[]>(["Monday", "Wednesday"]);
  const [start, setStart] = useState("07:00");
  const [end, setEnd] = useState("08:15");
  const [color, setColor] = useState<string>(EVENT_COLOR_PRESETS[0].value);
  const [error, setError] = useState<string | null>(null);

  const toggleDay = (d: DayName) => {
    setDays((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError("Please enter an event title.");
      return;
    }
    if (days.length === 0) {
      setError("Select at least one day.");
      return;
    }
    if (compareTime(start, end) >= 0) {
      setError("End time must be after start time.");
      return;
    }

    onAddEvent({
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: cleanTitle,
      days,
      start,
      end,
      color: sanitizeColor(color),
    });

    setTitle("");
    setDays(["Monday", "Wednesday"]);
    setStart("07:00");
    setEnd("08:15");
    setError(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Custom Activity</DialogTitle>
          <DialogDescription>
            Block recurring commitments like Gym, Club meetings, BTP research, or meals.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1.5">
            <label htmlFor="evt-title" className="text-xs font-semibold text-muted-foreground">
              Event Title
            </label>
            <Input
              id="evt-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Gym, Robotics Club, Lab Meeting"
              required
            />
          </div>

          <fieldset className="space-y-1.5">
            <legend className="text-xs font-semibold text-muted-foreground">Days</legend>
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => {
                const active = days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      toggleDay(day);
                      setError(null);
                    }}
                    className={cn(
                      "cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-elevated text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="evt-start" className="text-xs font-semibold text-muted-foreground">
                Start Time
              </label>
              <Input
                id="evt-start"
                type="time"
                value={start}
                onChange={(e) => {
                  setStart(e.target.value);
                  setError(null);
                }}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="evt-end" className="text-xs font-semibold text-muted-foreground">
                End Time
              </label>
              <Input
                id="evt-end"
                type="time"
                value={end}
                onChange={(e) => {
                  setEnd(e.target.value);
                  setError(null);
                }}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="evt-color" className="text-xs font-semibold text-muted-foreground">
              Color Category
            </label>
            <select
              id="evt-color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="flex h-9 w-full rounded-lg border border-line bg-input px-3 py-1.5 text-[13px] text-foreground focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25"
            >
              {EVENT_COLOR_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-500">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="default">
              Add Event
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
