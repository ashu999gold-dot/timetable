import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { Toaster, toast } from "sonner";
import { CommandPalette } from "@/components/CommandPalette";
import { ConflictBanner, ConflictResolverModal } from "@/components/ConflictPanel";
import { CourseDetailModal } from "@/components/CourseDetailModal";
import { CourseSidebar } from "@/components/CourseSidebar";
import { CustomEventModal } from "@/components/CustomEventModal";
import { DraftsModal } from "@/components/DraftsModal";
import { ExportMenu } from "@/components/ExportMenu";
import { Header } from "@/components/Header";
import { HeroStrip } from "@/components/HeroStrip";
import { QrModal } from "@/components/QrModal";
import { SlotExplorerSheet, type SlotExplorerTarget } from "@/components/SlotExplorerSheet";
import { SlotGuideFooter } from "@/components/SlotGuideFooter";
import { TimetableGrid } from "@/components/TimetableGrid";
import { WorkloadSheet } from "@/components/WorkloadSheet";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { buildShareUrl, downloadIcs, exportSchedulePng } from "@/lib/exports";
import {
  analyzeSchedule,
  calculateAcademicMetrics,
  detectConflicts,
  getBaseTimeSlotsForSemester,
  isLunchFreeDaily,
  pickPalette,
} from "@/lib/schedule-math";
import { defaultScheduleStore } from "@/lib/store";
import type {
  ConflictItem,
  Course,
  CustomEventItem,
  DayName,
  ScheduleDraft,
  SelectedCourse,
  ThemeMode,
  TimetableDataset,
} from "@/types/timetable";

export function App() {
  const [dataset, setDataset] = useState<TimetableDataset | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [theme, setTheme] = useState<ThemeMode>(() => defaultScheduleStore.loadTheme());
  const [currentSemId, setCurrentSemId] = useState<string>("sem2");
  const [selectedCourses, setSelectedCourses] = useState<SelectedCourse[]>([]);
  const [customEvents, setCustomEvents] = useState<CustomEventItem[]>([]);
  const [drafts, setDrafts] = useState<ScheduleDraft[]>(() =>
    defaultScheduleStore.loadDrafts()
  );

  const [mobileDay, setMobileDay] = useState<"all" | DayName>("all");
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);

  // Overlays
  const [commandOpen, setCommandOpen] = useState(false);
  const [addEventOpen, setAddEventOpen] = useState(false);
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [workloadOpen, setWorkloadOpen] = useState(false);
  const [slotTarget, setSlotTarget] = useState<SlotExplorerTarget | null>(null);
  const [activeCourse, setActiveCourse] = useState<SelectedCourse | null>(null);
  const [activeConflict, setActiveConflict] = useState<ConflictItem | null>(null);
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const captureRef = useRef<HTMLDivElement | null>(null);
  const hydratedRef = useRef(false);

  // Apply theme to document.body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    defaultScheduleStore.saveTheme(theme);
  }, [theme]);

  // Fetch timetable dataset JSON
  useEffect(() => {
    let cancelled = false;
    fetch("/data/timetable.json", { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<TimetableDataset>;
      })
      .then((data) => {
        if (cancelled) return;
        setDataset(data);

        const params = new URLSearchParams(window.location.search);
        const semParam = params.get("sem");
        const coursesParam = params.get("courses");
        const hasCoursesParam = Boolean(coursesParam && coursesParam.trim());

        const initialSem =
          semParam && data.semesters[semParam]
            ? semParam
            : data.defaultSemesterId || Object.keys(data.semesters)[0] || "sem2";

        const catalog = (data.semesters[initialSem]?.courses || []).filter(
          (c) => c.code && c.code.trim().length > 0
        );

        setCurrentSemId(initialSem);

        if (hasCoursesParam && coursesParam) {
          const loaded: SelectedCourse[] = [];
          const seen = new Set<string>();
          coursesParam.split(",").forEach((rawCode) => {
            const target = rawCode.trim().toLowerCase();
            const found = catalog.find((ac) => ac.code.toLowerCase() === target);
            if (found && !seen.has(found.code)) {
              seen.add(found.code);
              loaded.push({ ...found, palette: pickPalette(loaded.length) });
            }
          });
          setSelectedCourses(loaded);
          setCustomEvents([]);
          toast.success(`Loaded ${loaded.length} course${loaded.length === 1 ? "" : "s"} from link`);
        } else {
          const saved = defaultScheduleStore.loadSchedule(initialSem, catalog);
          setSelectedCourses(saved.courses);
          setCustomEvents(saved.events);
        }
        hydratedRef.current = true;
      })
      .catch((err) => {
        console.error("Failed to load timetable dataset:", err);
        if (!cancelled) {
          setLoadError("Could not load timetable dataset. Please refresh the page.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Persist schedule changes for active semester
  useEffect(() => {
    if (!hydratedRef.current || !dataset) return;
    defaultScheduleStore.saveSchedule(currentSemId, {
      courses: selectedCourses,
      events: customEvents,
    });
  }, [currentSemId, selectedCourses, customEvents, dataset]);

  // Global keyboard shortcuts (Ctrl/Cmd+K palette, / focuses search)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      } else if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const semestersList = useMemo(
    () => (dataset ? Object.values(dataset.semesters) : []),
    [dataset]
  );

  const activeSemester = dataset?.semesters[currentSemId];

  const availableCourses = useMemo(
    () =>
      (activeSemester?.courses || []).filter((c) => c.code && c.code.trim().length > 0),
    [activeSemester]
  );

  const selectedCodes = useMemo(
    () => new Set(selectedCourses.map((c) => c.code)),
    [selectedCourses]
  );

  const conflicts = useMemo(
    () => detectConflicts(selectedCourses, customEvents),
    [selectedCourses, customEvents]
  );

  const metrics = useMemo(
    () => calculateAcademicMetrics(selectedCourses, customEvents),
    [selectedCourses, customEvents]
  );

  const analysis = useMemo(
    () => analyzeSchedule(selectedCourses, customEvents),
    [selectedCourses, customEvents]
  );

  const baseSlots = useMemo(
    () =>
      getBaseTimeSlotsForSemester(
        currentSemId,
        availableCourses,
        activeSemester?.timeSlots
      ),
    [currentSemId, availableCourses, activeSemester?.timeSlots]
  );

  const lunchFree = useMemo(
    () => isLunchFreeDaily(selectedCourses, customEvents, baseSlots),
    [selectedCourses, customEvents, baseSlots]
  );

  const handleSelectSemester = useCallback(
    (nextSemId: string) => {
      if (!dataset || nextSemId === currentSemId || !dataset.semesters[nextSemId]) return;
      const catalog = dataset.semesters[nextSemId].courses.filter(
        (c) => c.code && c.code.trim().length > 0
      );
      const saved = defaultScheduleStore.loadSchedule(nextSemId, catalog);
      setPreviewCourse(null);
      setCurrentSemId(nextSemId);
      setSelectedCourses(saved.courses);
      setCustomEvents(saved.events);
      toast.success(`Switched to ${dataset.semesters[nextSemId].label}`);
    },
    [dataset, currentSemId]
  );

  const handleAddCourse = useCallback((course: Course) => {
    setSelectedCourses((prev) => {
      if (prev.some((c) => c.code === course.code)) {
        toast.info(`${course.code} is already in your schedule.`);
        return prev;
      }
      toast.success(`Added ${course.code}`);
      return [...prev, { ...course, palette: pickPalette(prev.length) }];
    });
  }, []);

  const handleRemoveCourse = useCallback((code: string) => {
    setSelectedCourses((prev) => prev.filter((c) => c.code !== code));
    toast.info(`Removed ${code}`);
  }, []);

  const handleSwapCourse = useCallback((oldCode: string, nextCourse: Course) => {
    setSelectedCourses((prev) => {
      const idx = prev.findIndex((c) => c.code === oldCode);
      const palette = idx >= 0 ? prev[idx].palette : pickPalette(prev.length);
      const filtered = prev.filter((c) => c.code !== oldCode && c.code !== nextCourse.code);
      toast.success(`Swapped ${oldCode} → ${nextCourse.code}`);
      return [...filtered, { ...nextCourse, palette }];
    });
  }, []);

  const handleAddEvent = useCallback((evt: CustomEventItem) => {
    setCustomEvents((prev) => [...prev, evt]);
    toast.success(`Added "${evt.title}"`);
  }, []);

  const handleRemoveEvent = useCallback((id: string) => {
    setCustomEvents((prev) => {
      const found = prev.find((e) => e.id === id);
      if (found) toast.info(`Removed "${found.title}"`);
      return prev.filter((e) => e.id !== id);
    });
  }, []);

  const handleCustomEventGridClick = useCallback((evt: CustomEventItem) => {
    if (window.confirm(`Remove custom activity "${evt.title}"?`)) {
      setCustomEvents((prev) => prev.filter((e) => e.id !== evt.id));
      toast.info(`Removed "${evt.title}"`);
    }
  }, []);

  const handleClearAll = useCallback(() => {
    if (selectedCourses.length === 0 && customEvents.length === 0) return;
    if (window.confirm("Clear all selected courses and custom activities?")) {
      setSelectedCourses([]);
      setCustomEvents([]);
      toast.success("Schedule cleared.");
    }
  }, [selectedCourses.length, customEvents.length]);

  const handleSaveDraft = useCallback(
    (rawName: string) => {
      if (selectedCourses.length === 0 && customEvents.length === 0) {
        toast.warning("Add courses before saving a draft.");
        return;
      }
      const name = rawName.trim() || `Schedule Draft ${new Date().toLocaleDateString()}`;
      const nextDraft: ScheduleDraft = {
        id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        sem: currentSemId,
        date: new Date().toISOString(),
        courses: selectedCourses,
        events: customEvents,
      };
      setDrafts((prev) => {
        const updated = [...prev, nextDraft];
        defaultScheduleStore.saveDrafts(updated);
        return updated;
      });
      toast.success(`Saved "${name}"`);
    },
    [currentSemId, selectedCourses, customEvents]
  );

  const handleLoadDraft = useCallback(
    (draft: ScheduleDraft) => {
      if (dataset && draft.sem && dataset.semesters[draft.sem] && draft.sem !== currentSemId) {
        setCurrentSemId(draft.sem);
      }
      const catalog = dataset?.semesters[draft.sem]?.courses || availableCourses;
      const restored: SelectedCourse[] = draft.courses.map((c, idx) => {
        const fresh = catalog.find((ac) => ac.code.toLowerCase() === c.code.toLowerCase());
        return { ...(fresh ?? c), palette: c.palette ?? pickPalette(idx) };
      });
      setSelectedCourses(restored);
      setCustomEvents(draft.events);
      toast.success(`Loaded "${draft.name}"`);
    },
    [dataset, currentSemId, availableCourses]
  );

  const handleDeleteDraft = useCallback((id: string) => {
    setDrafts((prev) => {
      const removed = prev.find((d) => d.id === id);
      const updated = prev.filter((d) => d.id !== id);
      defaultScheduleStore.saveDrafts(updated);
      if (removed) toast.info(`Deleted "${removed.name}"`);
      return updated;
    });
  }, []);

  const handleExportPng = useCallback(
    async (format: "desktop" | "mobile" | "paper") => {
      if (selectedCourses.length === 0 && customEvents.length === 0) {
        toast.warning("Add courses before exporting.");
        return;
      }
      if (!captureRef.current) return;
      const toastId = toast.loading("Rendering high-resolution PNG…");
      try {
        await exportSchedulePng(captureRef.current, format, currentSemId);
        toast.success("Schedule PNG downloaded.", { id: toastId });
      } catch (err) {
        console.error("PNG export error", err);
        toast.error("Export failed. Try Ctrl+P print instead.", { id: toastId });
      }
    },
    [selectedCourses.length, customEvents.length, currentSemId]
  );

  const handleExportIcs = useCallback(() => {
    if (selectedCourses.length === 0 && customEvents.length === 0) {
      toast.warning("Add courses before exporting calendar.");
      return;
    }
    downloadIcs(currentSemId, selectedCourses, customEvents);
    toast.success("iCalendar (.ics) downloaded with IST timezone & reminders.");
  }, [currentSemId, selectedCourses, customEvents]);

  const handleCopyShareLink = useCallback(() => {
    const shareUrl = buildShareUrl(currentSemId, selectedCourses);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => toast.success("Shareable link copied to clipboard."))
        .catch(() => window.prompt("Copy this timetable link:", shareUrl));
    } else {
      window.prompt("Copy this timetable link:", shareUrl);
    }
  }, [currentSemId, selectedCourses]);

  const handleOpenQr = useCallback(() => {
    setQrUrl(buildShareUrl(currentSemId, selectedCourses));
  }, [currentSemId, selectedCourses]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-foreground">
        <AnimatedGridPattern className="no-print opacity-80" />

        <div className="relative z-10 mx-auto max-w-[1520px] px-4 pb-12 pt-4 sm:px-6">
          <Header
            semesters={semestersList}
            currentSemId={currentSemId}
            sourceUpdatedAt={activeSemester?.sourceUpdatedAt}
            updatedAt={dataset?.updatedAt || ""}
            theme={theme}
            onSelectSemester={handleSelectSemester}
            onSelectTheme={setTheme}
            onOpenCommand={() => setCommandOpen(true)}
            onPrint={() => window.print()}
          />

          {loadError ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-500/35 bg-red-500/10 p-6 text-center text-sm text-red-400"
            >
              {loadError}
            </div>
          ) : !dataset ? (
            <div className="space-y-4">
              <div className="h-[74px] animate-pulse rounded-2xl border border-line bg-surface" />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[372px_minmax(0,1fr)]">
                <div className="h-[520px] animate-pulse rounded-2xl border border-line bg-surface" />
                <div className="h-[520px] animate-pulse rounded-2xl border border-line bg-surface" />
              </div>
            </div>
          ) : (
            <>
              <HeroStrip
                semesterId={currentSemId}
                semesterLabel={activeSemester?.label || currentSemId}
                catalogCount={availableCourses.length}
                metrics={metrics}
                conflicts={conflicts}
                lunchFree={lunchFree}
                baseSlots={baseSlots}
                sourceUpdatedAt={activeSemester?.sourceUpdatedAt}
                onJumpToClashes={() => {
                  document
                    .getElementById("clash-banner")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              />

              <main className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[372px_minmax(0,1fr)]">
                <CourseSidebar
                  semesterLabel={activeSemester?.label || currentSemId}
                  availableCourses={availableCourses}
                  selectedCourses={selectedCourses}
                  customEvents={customEvents}
                  metrics={metrics}
                  searchInputRef={searchInputRef}
                  onAddCourse={handleAddCourse}
                  onRemoveCourse={handleRemoveCourse}
                  onInspectCourse={setActiveCourse}
                  onRemoveEvent={handleRemoveEvent}
                  onHoverCourse={setPreviewCourse}
                  onOpenAddEvent={() => setAddEventOpen(true)}
                  onOpenDrafts={() => setDraftsOpen(true)}
                  onOpenWorkload={() => setWorkloadOpen(true)}
                  onClearAll={handleClearAll}
                />

                <div className="min-w-0 space-y-4">
                  <ConflictBanner
                    conflicts={conflicts}
                    onResolve={setActiveConflict}
                  />

                  <TimetableGrid
                    semesterLabel={activeSemester?.label || currentSemId}
                    baseSlots={baseSlots}
                    selectedCourses={selectedCourses}
                    customEvents={customEvents}
                    conflicts={conflicts}
                    previewCourse={previewCourse}
                    theme={theme}
                    mobileDay={mobileDay}
                    captureRef={captureRef}
                    headerRight={
                      <ExportMenu
                        onExportPng={handleExportPng}
                        onExportIcs={handleExportIcs}
                        onCopyShareLink={handleCopyShareLink}
                        onOpenQr={handleOpenQr}
                        onOpenDrafts={() => setDraftsOpen(true)}
                      />
                    }
                    onMobileDayChange={setMobileDay}
                    onEmptySlotClick={(day, start, end, slotCode) =>
                      setSlotTarget({ day, start, end, slotCode })
                    }
                    onCourseClick={setActiveCourse}
                    onCustomEventClick={handleCustomEventGridClick}
                  />
                </div>
              </main>
            </>
          )}

          <SlotGuideFooter />
        </div>

        {/* Modals, Drawers & Command Palette */}
        <CommandPalette
          open={commandOpen}
          courses={availableCourses}
          selectedCodes={selectedCodes}
          semesterLabel={activeSemester?.label || currentSemId}
          onOpenChange={setCommandOpen}
          onSelectCourse={handleAddCourse}
          onHoverCourse={setPreviewCourse}
        />

        <SlotExplorerSheet
          target={slotTarget}
          availableCourses={availableCourses}
          selectedCourses={selectedCourses}
          customEvents={customEvents}
          onClose={() => setSlotTarget(null)}
          onAddCourse={handleAddCourse}
          onHoverCourse={setPreviewCourse}
        />

        <WorkloadSheet
          open={workloadOpen}
          analysis={analysis}
          onOpenChange={setWorkloadOpen}
        />

        <CourseDetailModal
          course={activeCourse}
          onClose={() => setActiveCourse(null)}
          onRemove={handleRemoveCourse}
        />

        <CustomEventModal
          open={addEventOpen}
          onOpenChange={setAddEventOpen}
          onAddEvent={handleAddEvent}
        />

        <ConflictResolverModal
          conflict={activeConflict}
          availableCourses={availableCourses}
          selectedCourses={selectedCourses}
          customEvents={customEvents}
          onClose={() => setActiveConflict(null)}
          onSwapCourse={handleSwapCourse}
          onDropCourse={handleRemoveCourse}
        />

        <DraftsModal
          open={draftsOpen}
          drafts={drafts}
          onOpenChange={setDraftsOpen}
          onSaveDraft={handleSaveDraft}
          onLoadDraft={handleLoadDraft}
          onDeleteDraft={handleDeleteDraft}
        />

        <QrModal url={qrUrl} onClose={() => setQrUrl(null)} />

        <Toaster
          theme={theme === "light" ? "light" : "dark"}
          position="bottom-right"
          richColors
        />
      </div>
    </MotionConfig>
  );
}

export default App;
