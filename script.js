/**
 * SlotSync — IIT Gandhinagar Timetable Planner
 * Split-pane workspace, proportional schedule blocks, hover ghost previews, and calendar/PNG exports
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Crisp Course Color Palettes (Dark & Light contrast-safe) ---
    const COURSE_PALETTES = [
        {
            bg: 'rgba(37, 99, 235, 0.20)',
            border: 'rgba(96, 165, 250, 0.45)',
            text: '#eff6ff',
            lightBg: 'rgba(37, 99, 235, 0.11)',
            lightBorder: 'rgba(37, 99, 235, 0.35)',
            lightText: '#1e3a8a',
            accent: '#3b82f6'
        },
        {
            bg: 'rgba(5, 150, 105, 0.20)',
            border: 'rgba(52, 211, 153, 0.45)',
            text: '#ecfdf5',
            lightBg: 'rgba(5, 150, 105, 0.11)',
            lightBorder: 'rgba(5, 150, 105, 0.35)',
            lightText: '#065f46',
            accent: '#10b981'
        },
        {
            bg: 'rgba(124, 58, 237, 0.20)',
            border: 'rgba(167, 139, 250, 0.45)',
            text: '#f5f3ff',
            lightBg: 'rgba(124, 58, 237, 0.11)',
            lightBorder: 'rgba(124, 58, 237, 0.35)',
            lightText: '#5b21b6',
            accent: '#8b5cf6'
        },
        {
            bg: 'rgba(217, 119, 6, 0.20)',
            border: 'rgba(251, 191, 36, 0.45)',
            text: '#fffbeb',
            lightBg: 'rgba(217, 119, 6, 0.12)',
            lightBorder: 'rgba(217, 119, 6, 0.38)',
            lightText: '#92400e',
            accent: '#f59e0b'
        },
        {
            bg: 'rgba(225, 29, 72, 0.20)',
            border: 'rgba(251, 113, 133, 0.45)',
            text: '#fff1f2',
            lightBg: 'rgba(225, 29, 72, 0.11)',
            lightBorder: 'rgba(225, 29, 72, 0.35)',
            lightText: '#9f1239',
            accent: '#f43f5e'
        },
        {
            bg: 'rgba(13, 148, 136, 0.20)',
            border: 'rgba(45, 212, 191, 0.45)',
            text: '#f0fdfa',
            lightBg: 'rgba(13, 148, 136, 0.11)',
            lightBorder: 'rgba(13, 148, 136, 0.35)',
            lightText: '#115e59',
            accent: '#14b8a6'
        },
        {
            bg: 'rgba(79, 70, 229, 0.20)',
            border: 'rgba(129, 140, 248, 0.45)',
            text: '#eef2ff',
            lightBg: 'rgba(79, 70, 229, 0.11)',
            lightBorder: 'rgba(79, 70, 229, 0.35)',
            lightText: '#3730a3',
            accent: '#6366f1'
        },
        {
            bg: 'rgba(2, 132, 199, 0.20)',
            border: 'rgba(56, 189, 248, 0.45)',
            text: '#f0f9ff',
            lightBg: 'rgba(2, 132, 199, 0.11)',
            lightBorder: 'rgba(2, 132, 199, 0.35)',
            lightText: '#075985',
            accent: '#0ea5e9'
        }
    ];

    const STANDARD_TIME_SLOTS = [
        { label: '08:30 – 09:50', start: '08:30', end: '09:50' },
        { label: '10:00 – 11:20', start: '10:00', end: '11:20' },
        { label: '11:30 – 12:50', start: '11:30', end: '12:50' },
        { label: '13:00 – 14:00', start: '13:00', end: '14:00', isBreak: true },
        { label: '14:00 – 15:20', start: '14:00', end: '15:20' },
        { label: '15:30 – 16:50', start: '15:30', end: '16:50' },
        { label: '17:00 – 18:20', start: '17:00', end: '18:20' }
    ];
    const EARLY_SLOT = { label: '07:00 – 08:15', start: '07:00', end: '08:15', isEarly: true };
    const EVENING_SLOT = { label: '18:30 – 19:50', start: '18:30', end: '19:50', isEvening: true };
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const SLOT_ROW_PX = 70;
    const BREAK_ROW_PX = 42;

    // --- State ---
    let currentSemId = (typeof DEFAULT_SEMESTER_ID !== 'undefined') ? DEFAULT_SEMESTER_ID : 'sem2';
    let availableCourses = [];
    const selectedCourses = new Map();
    let customEvents = [];

    let activeDept = 'all';
    let activeLevel = 'all';
    let activeTime = 'all';
    let activeSpecial = 'all';
    let activeMobileDay = 'all';
    let activeGridGeometry = null;
    let keyboardIndex = -1;
    let currentDropdownCourses = [];

    // --- DOM Elements ---
    const semButtons = document.querySelectorAll('.sem-btn');
    const activeSemDisplay = document.getElementById('active-sem-display');
    const syncStatusPill = document.getElementById('sync-status-pill');
    const exportSemLabel = document.getElementById('export-sem-label');
    const themeButtons = document.querySelectorAll('.theme-btn');
    const quickPrintBtn = document.getElementById('quick-print-btn');

    const searchInput = document.getElementById('course-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const searchResults = document.getElementById('search-results');
    const deptChips = document.querySelectorAll('#dept-filter-row .filter-chip');
    const subChips = document.querySelectorAll('.sub-chip');

    const selectedList = document.getElementById('selected-list');
    const courseCount = document.getElementById('course-count');
    const creditSummaryBar = document.getElementById('credit-summary-bar');
    const conflictPanel = document.getElementById('conflict-panel');
    const conflictList = document.getElementById('conflict-list');

    const clearAllBtn = document.getElementById('clear-all-btn');
    const addCustomEventBtn = document.getElementById('add-custom-event-btn');
    const optimizeBtn = document.getElementById('optimize-btn');

    const aiInsightsPanel = document.getElementById('ai-insights-panel');
    const insightsContent = document.getElementById('insights-content');
    const closeInsightsBtn = document.getElementById('close-insights');
    const timetableGrid = document.getElementById('timetable-grid');
    const captureArea = document.getElementById('capture-area');
    const mobileDayTabs = document.querySelectorAll('.day-tab');

    const exportDropdownBtn = document.getElementById('export-dropdown-btn');
    const exportMenu = document.getElementById('export-menu');
    const exportOptions = document.querySelectorAll('.export-option');

    const courseModal = document.getElementById('course-modal');
    const closeCourseModalBtn = document.getElementById('close-course-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalRemoveCourseBtn = document.getElementById('modal-remove-course-btn');

    const customEventModal = document.getElementById('custom-event-modal');
    const closeEventModalBtn = document.getElementById('close-event-modal');
    const cancelEventBtn = document.getElementById('cancel-event-btn');
    const customEventForm = document.getElementById('custom-event-form');

    const resolverModal = document.getElementById('resolver-modal');
    const closeResolverModalBtn = document.getElementById('close-resolver-modal');
    const resolverContent = document.getElementById('resolver-content');

    const slotDrawer = document.getElementById('slot-explorer-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const explorerTitle = document.getElementById('explorer-title');
    const explorerSubtitle = document.getElementById('explorer-subtitle');
    const slotSearchInput = document.getElementById('slot-search-input');
    const slotCoursesList = document.getElementById('slot-courses-list');

    const draftsModal = document.getElementById('drafts-modal');
    const closeDraftsModalBtn = document.getElementById('close-drafts-modal');
    const closeDraftsBtn = document.getElementById('close-drafts-btn');
    const draftsList = document.getElementById('drafts-list');
    const draftNameInput = document.getElementById('draft-name-input');
    const saveCurrentDraftBtn = document.getElementById('save-current-draft-btn');
    const openDraftsBtn = document.getElementById('open-drafts-btn');

    let activeModalCourse = null;
    let activeSlotExplorerData = null;

    // --- Security, Formatting & Storage Helpers ---
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeColor(color) {
        const val = String(color || '').trim();
        if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/.test(val)) {
            return val;
        }
        if (/^#[0-9a-fA-F]{3,8}$/.test(val)) {
            return val;
        }
        return 'rgba(99, 102, 241, 0.85)';
    }

    function getSafeHttpUrl(rawUrl) {
        const trimmed = String(rawUrl || '').trim();
        if (!trimmed) return null;
        try {
            const parsed = new URL(trimmed);
            return (parsed.protocol === 'https:' || parsed.protocol === 'http:') ? parsed.href : null;
        } catch {
            return null;
        }
    }

    function readSavedDrafts() {
        try {
            const parsed = JSON.parse(localStorage.getItem('saved_drafts') || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.warn('Failed to parse saved drafts', e);
            return [];
        }
    }

    function timeToMinutes(t) {
        if (!t || !String(t).includes(':')) return 0;
        const [h, m] = String(t).split(':').map(Number);
        return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
    }

    function initSyncTimestamp() {
        if (!syncStatusPill) return;
        if (typeof SEMESTER_UPDATED_AT !== 'undefined' && SEMESTER_UPDATED_AT) {
            const d = new Date(SEMESTER_UPDATED_AT);
            if (!Number.isNaN(d.getTime())) {
                const formatted = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
                syncStatusPill.textContent = `Synced ${formatted}`;
                syncStatusPill.title = `Catalog generated ${d.toLocaleString()}`;
                return;
            }
        }
        syncStatusPill.textContent = '2026–27 Catalog';
    }

    // --- Toast Notification System ---
    function showToast(message, type = 'info', duration = 2600) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const labels = { info: 'Info', success: 'Done', warning: 'Note', error: 'Error' };
        toast.innerHTML = `<span style="font-weight:700;color:var(--accent);">${labels[type] || 'Info'}:</span><span>${escapeHtml(message)}</span>`;
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('toast-visible'));
        setTimeout(() => {
            toast.classList.remove('toast-visible');
            toast.addEventListener('transitionend', () => toast.remove(), { once: true });
        }, duration);
    }

    // --- Theme Management ---
    function initTheme() {
        const savedTheme = localStorage.getItem('app_theme') || 'dark';
        setTheme(savedTheme);

        themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.dataset.theme;
                setTheme(theme);
                localStorage.setItem('app_theme', theme);
                renderTimetable();
            });
        });
    }

    function setTheme(theme) {
        const valid = (theme === 'light' || theme === 'oled') ? theme : 'dark';
        document.body.setAttribute('data-theme', valid);
        themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === valid);
        });
    }

    // --- Semester Management ---
    function initSemester(semId, skipLoadStorage = false) {
        currentSemId = semId;
        semButtons.forEach(b => b.classList.toggle('active', b.dataset.sem === semId));

        if (typeof SEMESTER_DATA !== 'undefined' && SEMESTER_DATA[semId]) {
            const semInfo = SEMESTER_DATA[semId];
            availableCourses = (semInfo.courses || []).filter(c => c.code && c.code.trim().length > 0);
            activeSemDisplay.textContent = semInfo.label;
            if (exportSemLabel) exportSemLabel.textContent = semInfo.label;

            if (!skipLoadStorage) {
                selectedCourses.clear();
                customEvents = [];

                try {
                    const savedCourses = localStorage.getItem(`saved_schedule_${semId}`);
                    if (savedCourses) {
                        const parsed = JSON.parse(savedCourses);
                        if (Array.isArray(parsed)) {
                            parsed.forEach(c => {
                                if (!c || !c.code) return;
                                const full = availableCourses.find(ac => ac.code === c.code) || c;
                                selectedCourses.set(full.code, { ...full, palette: c.palette || getNextPalette() });
                            });
                        }
                    }

                    const savedEvents = localStorage.getItem(`saved_events_${semId}`);
                    if (savedEvents) {
                        const parsedEvents = JSON.parse(savedEvents);
                        if (Array.isArray(parsedEvents)) customEvents = parsedEvents;
                    }
                } catch (e) {
                    console.warn('Failed to load saved state for semester', e);
                }
            }

            renderSelectedCourses();
            renderTimetable();
        }
    }

    function switchSemester(newSemId) {
        if (newSemId === currentSemId) return;
        persistCurrentState();
        initSemester(newSemId);
        showToast(`Loaded ${SEMESTER_DATA[newSemId]?.label || newSemId}`, 'success', 2000);
    }

    function persistCurrentState() {
        try {
            const coursesArray = Array.from(selectedCourses.values());
            localStorage.setItem(`saved_schedule_${currentSemId}`, JSON.stringify(coursesArray));
            localStorage.setItem(`saved_events_${currentSemId}`, JSON.stringify(customEvents));
        } catch (e) {
            console.error('Could not persist schedule', e);
        }
    }

    function getNextPalette() {
        return COURSE_PALETTES[selectedCourses.size % COURSE_PALETTES.length];
    }

    // --- Academic Credit Metrics Bar ---
    function updateAcademicMetrics() {
        const metrics = AIUtils.calculateAcademicMetrics(selectedCourses, customEvents);

        courseCount.textContent = `(${metrics.courseCount})`;
        creditSummaryBar.innerHTML = `
            <span class="credit-counter"><strong>${metrics.totalCredits.toFixed(1)}</strong> Cr</span>
            <span class="credit-status-pill ${escapeHtml(metrics.loadBadgeClass)}">${escapeHtml(metrics.loadStatus)}</span>
        `;
    }

    // --- Search & Filtering Engine ---
    let searchTimer = null;

    function performSearch() {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            const query = searchInput.value.trim().toLowerCase();
            if (clearSearchBtn) {
                clearSearchBtn.classList.toggle('hidden', query.length === 0);
            }

            if (query.length < 2 && activeDept === 'all' && activeLevel === 'all' && activeTime === 'all' && activeSpecial === 'all') {
                searchResults.classList.add('hidden');
                currentDropdownCourses = [];
                keyboardIndex = -1;
                clearGhostPreview();
                return;
            }

            let filtered = availableCourses;

            if (activeDept !== 'all') {
                filtered = filtered.filter(c => c.dept === activeDept);
            }
            if (activeLevel !== 'all') {
                filtered = filtered.filter(c => c.level === activeLevel);
            }
            if (activeSpecial === 'minor') {
                filtered = filtered.filter(c => c.minor && c.minor.length > 0);
            } else if (activeSpecial === 'elective') {
                filtered = filtered.filter(c => c.hss_bs && c.hss_bs.length > 0);
            }
            if (activeTime !== 'all') {
                filtered = AIUtils.filterByTimePreference(filtered, activeTime);
            }

            if (query.length >= 2) {
                filtered = filtered.filter(c => {
                    const code = c.code.toLowerCase();
                    const name = c.name.toLowerCase();
                    const instructor = (c.instructor || '').toLowerCase();
                    const slotsStr = c.slots.map(s => s.slot_code + ' ' + (s.venue || '')).join(' ').toLowerCase();

                    return code.includes(query) ||
                        name.includes(query) ||
                        instructor.includes(query) ||
                        slotsStr.includes(query) ||
                        AIUtils.fuzzyMatch(name, query);
                });
            }

            renderDropdown(filtered.slice(0, 25));
        }, 70);
    }

    function renderDropdown(courses) {
        searchResults.innerHTML = '';
        currentDropdownCourses = courses;
        keyboardIndex = -1;
        clearGhostPreview();

        if (courses.length === 0) {
            searchResults.innerHTML = `<div class="empty-state">No matching courses in ${escapeHtml(SEMESTER_DATA[currentSemId]?.label || 'semester')}</div>`;
            searchResults.classList.remove('hidden');
            return;
        }

        courses.forEach((c, idx) => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.setAttribute('role', 'option');
            item.dataset.idx = String(idx);

            const isAlreadySelected = selectedCourses.has(c.code);
            const slotPreview = c.slots.length > 0
                ? c.slots.map(s => s.slot_code).filter((v, i, a) => a.indexOf(v) === i).join(', ')
                : 'TBA';

            item.innerHTML = `
                <div class="dd-left">
                    <div class="dd-top-line">
                        <span class="dd-code">${escapeHtml(c.code)}</span>
                        <span class="dd-ltpc">${escapeHtml(c.ltpc || (c.credits + ' Cr'))}</span>
                    </div>
                    <div class="dd-name">${escapeHtml(c.name)}</div>
                    <div class="dd-meta">${escapeHtml(c.instructor || 'TBA')}</div>
                </div>
                <div class="dd-right">
                    <span class="dd-slots-preview">${escapeHtml(slotPreview)}</span>
                    <button class="dd-add-btn" type="button">${isAlreadySelected ? 'Added' : '+ Add'}</button>
                </div>
            `;

            item.addEventListener('mouseenter', () => {
                setKeyboardHighlight(idx, false);
                if (!isAlreadySelected) showGhostPreview(c);
            });
            item.addEventListener('mouseleave', () => clearGhostPreview());
            item.addEventListener('click', () => selectDropdownCourse(c));

            searchResults.appendChild(item);
        });

        searchResults.classList.remove('hidden');
    }

    function selectDropdownCourse(c) {
        clearGhostPreview();
        if (!selectedCourses.has(c.code)) {
            addCourse(c);
            searchInput.value = '';
            if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
            searchResults.classList.add('hidden');
            currentDropdownCourses = [];
            keyboardIndex = -1;
        } else {
            showToast(`${c.code} is already in your schedule`, 'info', 1800);
        }
    }

    function setKeyboardHighlight(idx, scrollIntoView = true) {
        const items = searchResults.querySelectorAll('.dropdown-item');
        items.forEach(el => el.classList.remove('kb-active'));
        keyboardIndex = idx;
        if (idx >= 0 && idx < items.length) {
            const activeEl = items[idx];
            activeEl.classList.add('kb-active');
            if (scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
            const course = currentDropdownCourses[idx];
            if (course && !selectedCourses.has(course.code)) {
                showGhostPreview(course);
            } else {
                clearGhostPreview();
            }
        } else {
            clearGhostPreview();
        }
    }

    // --- Course Selection Management ---
    function addCourse(course) {
        if (selectedCourses.has(course.code)) {
            showToast(`${course.code} is already selected.`, 'warning');
            return;
        }

        const palette = getNextPalette();
        selectedCourses.set(course.code, { ...course, palette });

        persistCurrentState();
        renderSelectedCourses();
        renderTimetable();
        if (!aiInsightsPanel.classList.contains('hidden')) renderAcademicInsights();
        showToast(`Added ${course.code}`, 'success', 1600);
    }

    function removeCourse(code) {
        if (selectedCourses.has(code)) {
            selectedCourses.delete(code);
            persistCurrentState();
            renderSelectedCourses();
            renderTimetable();
            if (!aiInsightsPanel.classList.contains('hidden')) renderAcademicInsights();
            showToast(`Removed ${code}`, 'info', 1500);
        }
    }

    function renderSelectedCourses() {
        selectedList.innerHTML = '';

        if (selectedCourses.size === 0 && customEvents.length === 0) {
            selectedList.innerHTML = `<p class="empty-state">No courses selected yet. Search above or click an empty grid slot.</p>`;
            conflictPanel.classList.add('hidden');
            updateAcademicMetrics();
            return;
        }

        selectedCourses.forEach((c, code) => {
            const item = document.createElement('div');
            item.className = 'selected-item';
            const palette = c.palette || getNextPalette();
            item.style.borderLeft = `3px solid ${palette.accent}`;

            item.innerHTML = `
                <div class="sel-info">
                    <div class="sel-code-line">
                        <span class="sel-code">${escapeHtml(c.code)}</span>
                        <span class="sel-cred">${escapeHtml(c.credits)} Cr</span>
                    </div>
                    <span class="sel-name" title="${escapeHtml(c.name)}">${escapeHtml(c.name)}</span>
                </div>
                <button class="remove-btn" title="Remove Course" aria-label="Remove ${escapeHtml(c.code)}">×</button>
            `;

            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                removeCourse(code);
            });

            item.addEventListener('click', () => openCourseModal(c));
            selectedList.appendChild(item);
        });

        customEvents.forEach((evt, idx) => {
            const item = document.createElement('div');
            item.className = 'selected-item custom-event-item';
            const safeColor = sanitizeColor(evt.color);
            const borderCol = safeColor.includes('rgba') ? safeColor.replace('0.85', '0.9') : safeColor;
            item.style.borderLeft = `3px solid ${borderCol}`;

            item.innerHTML = `
                <div class="sel-info">
                    <div class="sel-code-line">
                        <span class="sel-code">${escapeHtml(evt.title)}</span>
                        <span class="sel-cred" style="color:${escapeHtml(borderCol)};">Activity</span>
                    </div>
                    <span class="sel-name">${escapeHtml((evt.days || []).join(', '))} (${escapeHtml(evt.start)} – ${escapeHtml(evt.end)})</span>
                </div>
                <button class="remove-btn" title="Remove Activity" aria-label="Remove ${escapeHtml(evt.title)}">×</button>
            `;

            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                customEvents.splice(idx, 1);
                persistCurrentState();
                renderSelectedCourses();
                renderTimetable();
                if (!aiInsightsPanel.classList.contains('hidden')) renderAcademicInsights();
                showToast(`Removed ${evt.title}`, 'info');
            });

            selectedList.appendChild(item);
        });

        updateAcademicMetrics();
        checkAndRenderConflicts();
    }

    // --- Conflict Detection & Resolution Engine ---
    function checkAndRenderConflicts() {
        const conflicts = AIUtils.detectConflicts(selectedCourses, customEvents);

        if (conflicts.length === 0) {
            conflictPanel.classList.add('hidden');
            return;
        }

        conflictPanel.classList.remove('hidden');
        conflictList.innerHTML = '';

        conflicts.forEach(c => {
            const item = document.createElement('div');
            item.className = 'conflict-item';

            item.innerHTML = `
                <div>
                    <strong>${escapeHtml(c.course1)}</strong> overlaps with <strong>${escapeHtml(c.course2)}</strong> on <strong>${escapeHtml(c.day)}</strong> (${escapeHtml(c.time1)})
                </div>
                <button class="conflict-resolve-btn" data-c1="${escapeHtml(c.course1)}" data-c2="${escapeHtml(c.course2)}">Resolve</button>
            `;

            item.querySelector('.conflict-resolve-btn').addEventListener('click', () => {
                openConflictResolver(c.course1, c.course2);
            });

            conflictList.appendChild(item);
        });
    }

    function openConflictResolver(code1, code2) {
        resolverContent.innerHTML = '';

        const res1 = AIUtils.findConflictResolutions(code1, availableCourses, selectedCourses);
        const res2 = AIUtils.findConflictResolutions(code2, availableCourses, selectedCourses);

        const buildResolverSection = (code, res) => {
            const div = document.createElement('div');
            div.style.marginBottom = '18px';
            div.innerHTML = `<h4 style="font-size:0.9rem;margin-bottom:6px;">Options for ${escapeHtml(code)}</h4>`;

            if (res.sections.length > 0) {
                const secGroup = document.createElement('div');
                secGroup.innerHTML = `<p style="font-size:0.76rem;color:var(--text-secondary);margin:6px 0;">Clash-Free Alternate Sections:</p>`;
                res.sections.forEach(s => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${escapeHtml(s.code)}</strong> (${escapeHtml(s.name)})
                            <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(s.slots.map(sl => sl.day + ' ' + sl.start).join(', '))}</div>
                        </div>
                        <button class="ui-button primary btn-sm">Swap Section</button>
                    `;
                    row.querySelector('button').onclick = () => {
                        selectedCourses.delete(code);
                        selectedCourses.set(s.code, { ...s, palette: getNextPalette() });
                        persistCurrentState();
                        renderSelectedCourses();
                        renderTimetable();
                        resolverModal.classList.add('hidden');
                        showToast(`Swapped to ${s.code}`, 'success');
                    };
                    secGroup.appendChild(row);
                });
                div.appendChild(secGroup);
            }

            if (res.alternatives.length > 0) {
                const altGroup = document.createElement('div');
                altGroup.innerHTML = `<p style="font-size:0.76rem;color:var(--text-secondary);margin:6px 0;">Clash-Free Electives in ${escapeHtml(selectedCourses.get(code)?.dept || 'Department')}:</p>`;
                res.alternatives.forEach(alt => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${escapeHtml(alt.code)}</strong>: ${escapeHtml(alt.name)} (${escapeHtml(alt.credits)} Cr)
                            <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(alt.slots.map(sl => sl.day + ' ' + sl.start).join(', '))}</div>
                        </div>
                        <button class="ui-button secondary btn-sm">Swap Course</button>
                    `;
                    row.querySelector('button').onclick = () => {
                        selectedCourses.delete(code);
                        selectedCourses.set(alt.code, { ...alt, palette: getNextPalette() });
                        persistCurrentState();
                        renderSelectedCourses();
                        renderTimetable();
                        resolverModal.classList.add('hidden');
                        showToast(`Replaced ${code} with ${alt.code}`, 'success');
                    };
                    altGroup.appendChild(row);
                });
                div.appendChild(altGroup);
            }

            const removeBtn = document.createElement('button');
            removeBtn.className = 'ui-button danger btn-sm';
            removeBtn.style.marginTop = '8px';
            removeBtn.textContent = `Drop ${code} from Schedule`;
            removeBtn.onclick = () => {
                removeCourse(code);
                resolverModal.classList.add('hidden');
            };
            div.appendChild(removeBtn);

            return div;
        };

        resolverContent.appendChild(buildResolverSection(code1, res1));
        resolverContent.appendChild(document.createElement('hr'));
        resolverContent.appendChild(buildResolverSection(code2, res2));

        resolverModal.classList.remove('hidden');
    }

    // --- Proportional Timetable Geometry & Rendering ---
    function getActiveTimeSlots() {
        const hasEvening = Array.from(selectedCourses.values()).some(c =>
            c.slots.some(s => s.start >= '18:00' || s.end > '18:20')
        ) || customEvents.some(e => e.start >= '18:00' || e.end > '18:20');

        const hasEarly = customEvents.some(e => e.start < '08:30');

        let slots = [...STANDARD_TIME_SLOTS];
        if (hasEarly) slots = [EARLY_SLOT, ...slots];
        if (hasEvening) slots = [...slots, EVENING_SLOT];
        return slots;
    }

    function computeSlotGeometry(activeSlots) {
        let cursor = 0;
        const bands = activeSlots.map(slot => {
            const h = slot.isBreak ? BREAK_ROW_PX : SLOT_ROW_PX;
            const band = {
                startMin: timeToMinutes(slot.start),
                endMin: timeToMinutes(slot.end),
                top: cursor,
                height: h,
                isBreak: Boolean(slot.isBreak)
            };
            cursor += h;
            return band;
        });

        function timeToY(timeStr, clampEnd = false) {
            const mins = timeToMinutes(timeStr);
            if (bands.length === 0) return 0;
            if (mins <= bands[0].startMin) return bands[0].top;

            for (let i = 0; i < bands.length; i++) {
                const b = bands[i];
                if (mins <= b.endMin) {
                    const ratio = (mins - b.startMin) / Math.max(b.endMin - b.startMin, 1);
                    return b.top + Math.max(0, Math.min(1, ratio)) * b.height;
                }
                if (i + 1 < bands.length && mins < bands[i + 1].startMin) {
                    // Time falls in the 10-min gap between rows; snap cleanly to boundary
                    return clampEnd ? (b.top + b.height) : bands[i + 1].top;
                }
            }
            const last = bands[bands.length - 1];
            return last.top + last.height;
        }

        return { totalHeight: cursor, bands, timeToY };
    }

    function assignOverlapColumns(dayEntries) {
        if (dayEntries.length === 0) return [];
        const sorted = [...dayEntries].sort((a, b) =>
            timeToMinutes(a.slot.start) - timeToMinutes(b.slot.start) ||
            timeToMinutes(b.slot.end) - timeToMinutes(a.slot.end)
        );

        // Cluster overlapping intervals so non-overlapping slots stay full-width
        const clusters = [];
        let currentCluster = [];
        let clusterEnd = -1;

        sorted.forEach(entry => {
            const s = timeToMinutes(entry.slot.start);
            const e = timeToMinutes(entry.slot.end);
            if (currentCluster.length === 0 || s < clusterEnd) {
                currentCluster.push(entry);
                clusterEnd = Math.max(clusterEnd, e);
            } else {
                clusters.push(currentCluster);
                currentCluster = [entry];
                clusterEnd = e;
            }
        });
        if (currentCluster.length > 0) clusters.push(currentCluster);

        const positioned = [];
        clusters.forEach(cluster => {
            const colEnds = [];
            const assigned = cluster.map(entry => {
                const s = timeToMinutes(entry.slot.start);
                const e = timeToMinutes(entry.slot.end);
                let col = colEnds.findIndex(endMin => endMin <= s);
                if (col === -1) {
                    col = colEnds.length;
                    colEnds.push(e);
                } else {
                    colEnds[col] = e;
                }
                return { entry, col };
            });
            const totalCols = Math.max(colEnds.length, 1);
            assigned.forEach(({ entry, col }) => {
                positioned.push({ entry, col, totalCols });
            });
        });

        return positioned;
    }

    function initGridSkeleton() {
        timetableGrid.innerHTML = '';
        const activeTimeSlots = getActiveTimeSlots();
        activeGridGeometry = computeSlotGeometry(activeTimeSlots);

        // Left Time Axis Column
        const timeCol = document.createElement('div');
        timeCol.className = 'time-axis-col';

        const corner = document.createElement('div');
        corner.className = 'grid-header corner';
        corner.textContent = 'IST';
        timeCol.appendChild(corner);

        activeTimeSlots.forEach(slot => {
            const timeLabel = document.createElement('div');
            timeLabel.className = `time-label ${slot.isBreak ? 'is-break' : ''}`;
            timeLabel.style.height = `${slot.isBreak ? BREAK_ROW_PX : SLOT_ROW_PX}px`;
            timeLabel.innerHTML = `
                <span class="time-start">${escapeHtml(slot.start)}</span>
                <span class="time-end">${escapeHtml(slot.end)}</span>
            `;
            timeCol.appendChild(timeLabel);
        });
        timetableGrid.appendChild(timeCol);

        // Day Columns
        DAYS.forEach(day => {
            const dayCol = document.createElement('div');
            dayCol.className = 'day-col';
            dayCol.dataset.day = day;

            const header = document.createElement('div');
            header.className = 'grid-header';
            header.dataset.day = day;
            header.textContent = day.slice(0, 3).toUpperCase();
            dayCol.appendChild(header);

            const slotsWrap = document.createElement('div');
            slotsWrap.className = 'day-slots-wrap';
            slotsWrap.style.height = `${activeGridGeometry.totalHeight}px`;

            activeTimeSlots.forEach((slot, rowIndex) => {
                if (slot.isBreak) {
                    const breakBand = document.createElement('div');
                    breakBand.className = 'break-slot-band';
                    breakBand.style.height = `${BREAK_ROW_PX}px`;
                    breakBand.textContent = day === 'Wednesday' ? 'LUNCH' : '';
                    slotsWrap.appendChild(breakBand);
                } else {
                    const cell = document.createElement('div');
                    cell.className = 'grid-cell';
                    cell.style.height = `${SLOT_ROW_PX}px`;
                    cell.dataset.day = day;
                    cell.dataset.slotIndex = String(rowIndex);
                    cell.dataset.start = slot.start;
                    cell.dataset.end = slot.end;

                    const slotCode = getStandardSlotCode(day, slot.start);
                    if (slotCode) cell.dataset.slotCode = slotCode;

                    cell.addEventListener('click', (e) => {
                        if (e.target === cell) {
                            openSlotExplorer(day, slot.start, slot.end, slotCode);
                        }
                    });

                    slotsWrap.appendChild(cell);
                }
            });

            const eventsLayer = document.createElement('div');
            eventsLayer.className = 'day-events-layer';
            eventsLayer.dataset.day = day;
            slotsWrap.appendChild(eventsLayer);

            dayCol.appendChild(slotsWrap);
            timetableGrid.appendChild(dayCol);
        });
    }

    function getStandardSlotCode(day, start) {
        const slotMatrix = {
            '08:30': { 'Monday': 'A1', 'Tuesday': 'B1', 'Wednesday': 'A2', 'Thursday': 'C2', 'Friday': 'B2' },
            '10:00': { 'Monday': 'C1', 'Tuesday': 'D1', 'Wednesday': 'E1', 'Thursday': 'D2', 'Friday': 'E2' },
            '11:30': { 'Monday': 'F1', 'Tuesday': 'G1', 'Wednesday': 'H2', 'Thursday': 'F2', 'Friday': 'G2' },
            '14:00': { 'Monday': 'I1', 'Tuesday': 'J1', 'Wednesday': 'I2', 'Thursday': 'K2', 'Friday': 'J2' },
            '15:30': { 'Monday': 'K1', 'Tuesday': 'L1', 'Wednesday': 'M1', 'Thursday': 'L2', 'Friday': 'M2' },
            '17:00': { 'Monday': 'H1', 'Tuesday': 'N1', 'Wednesday': 'P1', 'Thursday': 'N2', 'Friday': 'P2' }
        };
        return slotMatrix[start] ? slotMatrix[start][day] : '';
    }

    function renderTimetable() {
        initGridSkeleton();
        if (!activeGridGeometry) return;

        const conflicts = AIUtils.detectConflicts(selectedCourses, customEvents);
        const byDay = {};
        DAYS.forEach(d => { byDay[d] = []; });

        selectedCourses.forEach(c => {
            c.slots.forEach(s => {
                if (!byDay[s.day]) return;
                const slotHasConflict = conflicts.some(conf =>
                    (conf.course1 === c.code && conf.day === s.day && conf.slot1?.start === s.start) ||
                    (conf.course2 === c.code && conf.day === s.day && conf.slot2?.start === s.start)
                );
                byDay[s.day].push({
                    item: c,
                    slot: s,
                    isCustom: false,
                    hasClash: slotHasConflict
                });
            });
        });

        customEvents.forEach(evt => {
            (evt.days || []).forEach(day => {
                if (!byDay[day]) return;
                const evtHasConflict = conflicts.some(conf =>
                    (conf.course1 === evt.title && conf.day === day) ||
                    (conf.course2 === evt.title && conf.day === day)
                );
                byDay[day].push({
                    item: evt,
                    slot: { start: evt.start, end: evt.end, venue: 'Personal' },
                    isCustom: true,
                    hasClash: evtHasConflict
                });
            });
        });

        DAYS.forEach(day => {
            const layer = timetableGrid.querySelector(`.day-events-layer[data-day="${day}"]`);
            if (!layer) return;

            const positioned = assignOverlapColumns(byDay[day]);
            positioned.forEach(({ entry, col, totalCols }) => {
                const card = createCourseCard(entry, totalCols, col);
                layer.appendChild(card);
            });
        });

        applyMobileDayFilter(activeMobileDay);
    }

    function createCourseCard(entry, totalCols, colIndex) {
        const { item, slot, isCustom, hasClash } = entry;
        const card = document.createElement('div');
        card.className = `course-card ${isCustom ? 'custom-event' : ''} ${hasClash ? 'has-clash' : ''}`;

        const topPx = activeGridGeometry.timeToY(slot.start, false) + 2;
        const bottomPx = activeGridGeometry.timeToY(slot.end, true) - 2;
        const heightPx = Math.max(bottomPx - topPx, 36);
        card.style.top = `${topPx}px`;
        card.style.height = `${heightPx}px`;

        const isLightTheme = document.body.getAttribute('data-theme') === 'light';

        if (isCustom) {
            const baseColor = sanitizeColor(item.color);
            const bgGrad = baseColor.includes('rgba')
                ? baseColor.replace('0.85', isLightTheme ? '0.16' : '0.24')
                : (isLightTheme ? 'rgba(99, 102, 241, 0.14)' : 'rgba(99, 102, 241, 0.24)');
            card.style.background = bgGrad;
            card.style.borderColor = baseColor.includes('rgba') ? baseColor.replace('0.85', '0.55') : baseColor;
            card.style.color = isLightTheme ? '#1e1b4b' : '#ffffff';
        } else {
            const p = item.palette || getNextPalette();
            card.style.background = isLightTheme ? (p.lightBg || p.bg) : p.bg;
            card.style.borderColor = isLightTheme ? (p.lightBorder || p.border) : p.border;
            card.style.color = isLightTheme ? (p.lightText || '#0f172a') : p.text;
        }

        if (totalCols > 1) {
            const widthPct = 100 / totalCols;
            const leftPct = widthPct * colIndex;
            card.style.width = `calc(${widthPct}% - 4px)`;
            card.style.left = `calc(${leftPct}% + 2px)`;
        } else {
            card.style.width = 'calc(100% - 6px)';
            card.style.left = '3px';
        }

        const typeBadge = isCustom
            ? '<span class="card-badge" style="background:rgba(99,102,241,0.22);">EVENT</span>'
            : (hasClash ? '<span class="clash-badge">CLASH</span>'
               : (slot.type === 'lab' ? '<span class="card-badge" style="background:rgba(217,119,6,0.25);">LAB</span>'
               : slot.type === 'tutorial' ? '<span class="card-badge" style="background:rgba(5,150,105,0.25);">TUT</span>' : ''));

        card.innerHTML = `
            <div class="card-top">
                <span class="card-code">${escapeHtml(item.code || item.title)}</span>
                ${typeBadge}
            </div>
            <div class="card-title">${escapeHtml(item.name || '')}</div>
            <div class="card-bottom">
                <span class="card-venue" title="${escapeHtml(slot.venue || 'TBA')}">${escapeHtml(slot.venue || 'TBA')}</span>
                <span>${escapeHtml(slot.start)}</span>
            </div>
        `;

        card.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isCustom) {
                if (confirm(`Remove custom activity "${item.title}"?`)) {
                    customEvents = customEvents.filter(ev => ev !== item);
                    persistCurrentState();
                    renderSelectedCourses();
                    renderTimetable();
                }
            } else {
                openCourseModal(item);
            }
        });

        return card;
    }

    // --- Hover Ghost Preview on Weekly Grid ---
    function clearGhostPreview() {
        timetableGrid.querySelectorAll('.course-card.ghost-preview').forEach(el => el.remove());
    }

    function showGhostPreview(course) {
        clearGhostPreview();
        if (!activeGridGeometry || !course || !Array.isArray(course.slots) || course.slots.length === 0) return;

        course.slots.forEach(s => {
            const layer = timetableGrid.querySelector(`.day-events-layer[data-day="${s.day}"]`);
            if (!layer) return;

            let clashes = false;
            selectedCourses.forEach(sel => {
                sel.slots.forEach(s2 => {
                    if (s2.day === s.day && AIUtils.timesOverlap(s.start, s.end, s2.start, s2.end)) {
                        clashes = true;
                    }
                });
            });
            customEvents.forEach(evt => {
                if ((evt.days || []).includes(s.day) && AIUtils.timesOverlap(s.start, s.end, evt.start, evt.end)) {
                    clashes = true;
                }
            });

            const ghost = document.createElement('div');
            ghost.className = `course-card ghost-preview ${clashes ? 'ghost-clash' : 'ghost-ok'}`;
            const topPx = activeGridGeometry.timeToY(s.start, false) + 2;
            const bottomPx = activeGridGeometry.timeToY(s.end, true) - 2;
            ghost.style.top = `${topPx}px`;
            ghost.style.height = `${Math.max(bottomPx - topPx, 36)}px`;
            ghost.style.width = 'calc(100% - 6px)';
            ghost.style.left = '3px';

            ghost.innerHTML = `
                <div class="card-top">
                    <span class="card-code">${escapeHtml(course.code)}</span>
                    <span class="${clashes ? 'clash-badge' : 'card-badge'}">${clashes ? 'CLASH' : 'PREVIEW'}</span>
                </div>
                <div class="card-title">${escapeHtml(course.name)}</div>
                <div class="card-bottom">
                    <span class="card-venue">${escapeHtml(s.venue || 'TBA')}</span>
                    <span>${escapeHtml(s.start)}</span>
                </div>
            `;
            layer.appendChild(ghost);
        });
    }

    // --- Mobile Day Filtering ---
    function applyMobileDayFilter(day) {
        activeMobileDay = day;

        mobileDayTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.day === day);
        });

        timetableGrid.querySelectorAll('.day-col').forEach(el => el.classList.remove('active-day-col'));

        if (day === 'all') {
            timetableGrid.classList.remove('single-day-mode');
        } else {
            timetableGrid.classList.add('single-day-mode');
            const activeCol = timetableGrid.querySelector(`.day-col[data-day="${day}"]`);
            if (activeCol) activeCol.classList.add('active-day-col');
        }
    }

    // --- Interactive Slot Explorer ---
    function openSlotExplorer(day, start, end, slotCode) {
        activeSlotExplorerData = { day, start, end, slotCode };
        explorerTitle.textContent = slotCode ? `Slot ${slotCode}` : 'Available Courses';
        explorerSubtitle.textContent = `${day} ${start} – ${end}`;

        renderSlotCourses();
        slotDrawer.classList.remove('hidden');
    }

    function renderSlotCourses(filterText = '') {
        if (!activeSlotExplorerData) return;
        const { day, start, end } = activeSlotExplorerData;

        let available = AIUtils.findCoursesForSlot(day, start, end, availableCourses, selectedCourses);

        if (filterText) {
            filterText = filterText.toLowerCase();
            available = available.filter(c =>
                c.code.toLowerCase().includes(filterText) ||
                c.name.toLowerCase().includes(filterText) ||
                c.dept.toLowerCase().includes(filterText)
            );
        }

        slotCoursesList.innerHTML = '';
        if (available.length === 0) {
            slotCoursesList.innerHTML = `<p class="empty-state">No clash-free courses match this slot.</p>`;
            return;
        }

        available.forEach(c => {
            const row = document.createElement('div');
            row.className = 'slot-course-item';

            row.innerHTML = `
                <div>
                    <strong>${escapeHtml(c.code)}</strong> (${escapeHtml(c.credits)} Cr)
                    <div style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(c.name)}</div>
                    <div style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(c.instructor || 'TBA')} • ${escapeHtml(c.slots.find(s => s.day === day)?.venue || 'TBA')}</div>
                </div>
                <button class="ui-button primary btn-sm" type="button">+ Add</button>
            `;

            row.addEventListener('mouseenter', () => showGhostPreview(c));
            row.addEventListener('mouseleave', () => clearGhostPreview());
            row.querySelector('button').addEventListener('click', () => {
                clearGhostPreview();
                addCourse(c);
                renderSlotCourses(slotSearchInput.value);
            });

            slotCoursesList.appendChild(row);
        });
    }

    if (slotSearchInput) {
        slotSearchInput.addEventListener('input', (e) => {
            renderSlotCourses(e.target.value);
        });
    }

    // --- Course Details Modal ---
    function openCourseModal(c) {
        activeModalCourse = c;
        document.getElementById('modal-dept-badge').textContent = c.dept;
        document.getElementById('modal-course-code').textContent = c.code;
        document.getElementById('modal-course-name').textContent = c.name;

        const body = document.getElementById('modal-course-body');
        const slotsTable = c.slots.map(s => `
            <tr>
                <td style="padding:5px 8px;font-weight:600;">${escapeHtml(s.day)}</td>
                <td style="padding:5px 8px;font-family:'JetBrains Mono',monospace;">${escapeHtml(s.start)} – ${escapeHtml(s.end)}</td>
                <td style="padding:5px 8px;"><span class="card-badge">${escapeHtml((s.type || 'Lecture').toUpperCase())}</span></td>
                <td style="padding:5px 8px;">${escapeHtml(s.venue || 'TBA')}</td>
            </tr>
        `).join('');

        const safeCoursePlanUrl = getSafeHttpUrl(c.course_plan);
        const coursePlanHtml = c.course_plan
            ? (safeCoursePlanUrl
                ? `<div class="meta-row"><span class="label">Course Plan</span><span class="val"><a href="${escapeHtml(safeCoursePlanUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Open Syllabus ↗</a></span></div>`
                : `<div class="meta-row"><span class="label">Course Plan</span><span class="val">${escapeHtml(c.course_plan)}</span></div>`)
            : '';

        body.innerHTML = `
            <div class="meta-row"><span class="label">Structure (L-T-P-C)</span><span class="val">${escapeHtml(c.ltpc || '-')} (${escapeHtml(c.credits)} Credits)</span></div>
            <div class="meta-row"><span class="label">Instructors</span><span class="val">${escapeHtml(c.instructor || 'TBA')}</span></div>
            <div class="meta-row"><span class="label">Level</span><span class="val">${escapeHtml(c.level)}</span></div>
            ${c.prereq ? `<div class="meta-row"><span class="label">Prerequisites</span><span class="val">${escapeHtml(c.prereq)}</span></div>` : ''}
            ${c.minor ? `<div class="meta-row"><span class="label">Minor</span><span class="val">${escapeHtml(c.minor)}</span></div>` : ''}
            ${c.hss_bs ? `<div class="meta-row"><span class="label">Classification</span><span class="val">${escapeHtml(c.hss_bs)}</span></div>` : ''}
            ${c.remarks ? `<div class="meta-row"><span class="label">Remarks</span><span class="val">${escapeHtml(c.remarks)}</span></div>` : ''}
            ${coursePlanHtml}

            <div style="margin-top:8px;">
                <span class="label" style="display:block;margin-bottom:6px;font-size:0.75rem;color:var(--text-muted);font-weight:600;">Scheduled Sessions</span>
                <table style="width:100%;border-collapse:collapse;font-size:0.76rem;background:var(--surface-elevated);border-radius:8px;overflow:hidden;">
                    <thead>
                        <tr style="border-bottom:1px solid var(--border-subtle);text-align:left;color:var(--text-muted);">
                            <th style="padding:6px 8px;">Day</th>
                            <th style="padding:6px 8px;">Time</th>
                            <th style="padding:6px 8px;">Type</th>
                            <th style="padding:6px 8px;">Venue</th>
                        </tr>
                    </thead>
                    <tbody>${slotsTable}</tbody>
                </table>
            </div>
        `;

        courseModal.classList.remove('hidden');
    }

    if (modalRemoveCourseBtn) {
        modalRemoveCourseBtn.addEventListener('click', () => {
            if (activeModalCourse) {
                removeCourse(activeModalCourse.code);
                courseModal.classList.add('hidden');
            }
        });
    }

    // --- Custom Activities Modal ---
    if (addCustomEventBtn) {
        addCustomEventBtn.addEventListener('click', () => {
            customEventModal.classList.remove('hidden');
        });
    }

    if (customEventForm) {
        customEventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('event-title').value.trim();
            const daysChecked = Array.from(document.querySelectorAll('input[name="event-day"]:checked')).map(cb => cb.value);
            const start = document.getElementById('event-start').value;
            const end = document.getElementById('event-end').value;
            const colorEl = document.getElementById('event-color');
            const color = sanitizeColor(colorEl ? colorEl.value : '');

            if (daysChecked.length === 0) {
                showToast('Please select at least one day.', 'warning');
                return;
            }

            if (AIUtils.compareTime(start, end) >= 0) {
                showToast('End time must be after start time.', 'error');
                return;
            }

            customEvents.push({ title, days: daysChecked, start, end, color });
            persistCurrentState();
            renderSelectedCourses();
            renderTimetable();
            if (!aiInsightsPanel.classList.contains('hidden')) renderAcademicInsights();

            customEventModal.classList.add('hidden');
            customEventForm.reset();
            showToast(`Added "${title}"`, 'success');
        });
    }

    // --- Workload & Gaps Panel ---
    if (optimizeBtn) {
        optimizeBtn.addEventListener('click', () => {
            renderAcademicInsights();
            aiInsightsPanel.classList.toggle('hidden');
        });
    }

    if (closeInsightsBtn) {
        closeInsightsBtn.addEventListener('click', () => {
            aiInsightsPanel.classList.add('hidden');
        });
    }

    function renderAcademicInsights() {
        const analysis = StudyOptimizer.analyze(selectedCourses, customEvents);
        if (!analysis.hasSchedule) {
            insightsContent.innerHTML = `<p class="empty-state">${escapeHtml(analysis.message)}</p>`;
            return;
        }

        const { metrics, studyBlocks, fatigueAlerts, freeWindows } = analysis;

        const dayEntries = Object.entries(metrics.dayWorkload);
        const maxDayHrs = Math.max(...dayEntries.map(([_, d]) => d.hours), 1);
        const barsHtml = dayEntries.map(([day, data]) => {
            const pct = Math.round((data.hours / maxDayHrs) * 100);
            const barColor = data.hours === 0 ? 'var(--border-strong)' : data.hours <= 3 ? '#10b981' : data.hours <= 5 ? '#3b82f6' : '#ef4444';
            return `
                <div class="day-bar-col">
                    <span class="day-bar-val">${escapeHtml(data.hours)}h</span>
                    <div class="day-bar" style="height:${Math.max(pct, 4)}%;background:${barColor};" title="${escapeHtml(day)}: ${escapeHtml(data.hours)}h across ${escapeHtml(data.classes)} classes"></div>
                    <span class="day-bar-label">${escapeHtml(day.slice(0, 3))}</span>
                </div>
            `;
        }).join('');

        insightsContent.innerHTML = `
            <div class="insights-grid">
                <div class="insight-metric-card">
                    <h4>Credits</h4>
                    <div class="insight-big-val">${metrics.totalCredits.toFixed(1)} <span style="font-size:0.82rem;color:var(--text-muted);">Cr</span></div>
                    <div class="insight-sub-val">${escapeHtml(metrics.loadAdvice)}</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Contact Hours</h4>
                    <div class="insight-big-val">${escapeHtml(metrics.weeklyContactHours)} <span style="font-size:0.82rem;color:var(--text-muted);">hrs/wk</span></div>
                    <div class="insight-sub-val">L: ${escapeHtml(metrics.totalLectureHrs)}h • T: ${escapeHtml(metrics.totalTutorialHrs)}h • P: ${escapeHtml(metrics.totalLabHrs)}h</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Free Half-Days</h4>
                    <div class="insight-big-val">${freeWindows.length}</div>
                    <div class="insight-sub-val">${escapeHtml(freeWindows.map(f => f.day.slice(0, 3) + ' ' + f.period).join(', ')) || 'No completely free half-days'}</div>
                </div>

                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>Daily Load</h4>
                    <div class="day-chart">${barsHtml}</div>
                </div>

                ${studyBlocks.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>Open Gaps (>= 45m)</h4>
                    <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
                        ${studyBlocks.slice(0, 5).map(b => `
                            <div style="background:var(--surface-card);border:1px solid var(--border-subtle);padding:8px 10px;border-radius:8px;font-size:0.78rem;">
                                <strong>${escapeHtml(b.day)} ${escapeHtml(b.start)}–${escapeHtml(b.end)} (${escapeHtml(b.durationStr)})</strong>
                                <span style="display:block;color:var(--text-secondary);margin-top:2px;">Between ${escapeHtml(b.afterCourse)} and ${escapeHtml(b.beforeCourse)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                ${fatigueAlerts.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;border-color:rgba(239,68,68,0.35);">
                    <h4 style="color:#f87171;">Consecutive Class Stretches</h4>
                    <ul style="padding-left:18px;font-size:0.78rem;color:var(--text-secondary);margin-top:6px;">
                        ${fatigueAlerts.map(a => `<li>${escapeHtml(a.message)}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
        `;
    }

    // --- Export Engine ---
    if (exportDropdownBtn) {
        exportDropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            exportMenu.classList.toggle('hidden');
        });
    }

    exportOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const action = opt.dataset.action;
            exportMenu.classList.add('hidden');

            if (action === 'image-desktop') exportImage('desktop');
            if (action === 'image-mobile') exportImage('mobile');
            if (action === 'image-paper') exportImage('paper');
            if (action === 'calendar') exportCalendar();
            if (action === 'share') handleShareLink();
            if (action === 'qr') handleQRCode();
            if (action === 'save-draft' || action === 'view-drafts') openDraftsModal();
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.add('hidden');
            clearGhostPreview();
        }
        if (!e.target.closest('.export-controls') && exportMenu) {
            exportMenu.classList.add('hidden');
        }
    });

    const externalScriptPromises = new Map();

    function loadExternalScript(url, integrity) {
        if (externalScriptPromises.has(url)) {
            return externalScriptPromises.get(url);
        }
        const promise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = url;
            script.async = true;
            script.crossOrigin = 'anonymous';
            if (integrity) script.integrity = integrity;
            script.onload = () => resolve();
            script.onerror = () => {
                externalScriptPromises.delete(url);
                script.remove();
                reject(new Error(`Failed to load ${url}`));
            };
            document.head.appendChild(script);
        });
        externalScriptPromises.set(url, promise);
        return promise;
    }

    const HTML2CANVAS_URL = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    const HTML2CANVAS_SRI = 'sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H';
    const QRCODE_URL = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
    const QRCODE_SRI = 'sha384-3zSEDfvllQohrq0PHL1fOXJuC/jSOO34H46t6UQfobFOmxE5BpjjaIJY5F2/bMnU';

    async function exportImage(format) {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('Add courses before exporting.', 'warning');
            return;
        }
        if (typeof html2canvas === 'undefined') {
            showToast('Loading image exporter...', 'info', 2500);
            try {
                await loadExternalScript(HTML2CANVAS_URL, HTML2CANVAS_SRI);
            } catch (err) {
                console.error('Failed to lazy-load html2canvas', err);
                showToast('Could not load export library. Try Ctrl+P print.', 'error');
                return;
            }
        }

        const brandingBar = document.getElementById('export-branding-bar');
        if (brandingBar) brandingBar.classList.remove('hidden');

        showToast('Rendering PNG...', 'info', 2000);

        const origBg = captureArea.style.background;
        const origWidth = captureArea.style.width;

        if (format === 'desktop') {
            captureArea.style.width = '1280px';
            captureArea.style.background = '#0b0f17';
        } else if (format === 'mobile') {
            captureArea.style.width = '720px';
            captureArea.style.background = '#0b0f17';
        } else if (format === 'paper') {
            captureArea.style.width = '1200px';
            captureArea.style.background = '#ffffff';
            captureArea.classList.add('export-paper-mode');
        }

        setTimeout(() => {
            html2canvas(captureArea, {
                scale: 2.5,
                backgroundColor: format === 'paper' ? '#ffffff' : '#0b0f17',
                useCORS: true
            }).then(canvas => {
                const link = document.createElement('a');
                link.download = `IITGN-Schedule-${currentSemId}-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png', 1.0);
                link.click();

                captureArea.style.background = origBg;
                captureArea.style.width = origWidth;
                captureArea.classList.remove('export-paper-mode');
                if (brandingBar) brandingBar.classList.add('hidden');
                showToast('Image exported.', 'success');
            }).catch(err => {
                console.error('Export error', err);
                captureArea.style.background = origBg;
                captureArea.style.width = origWidth;
                captureArea.classList.remove('export-paper-mode');
                if (brandingBar) brandingBar.classList.add('hidden');
                showToast('Export failed. Try Ctrl+P print.', 'error');
            });
        }, 250);
    }

    function exportCalendar() {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('No courses to export.', 'warning');
            return;
        }

        const now = new Date();
        const stamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

        const isSem2 = currentSemId === 'sem2';
        const semStartYear = isSem2 ? 2027 : 2026;
        const semStartMonth = isSem2 ? 0 : 7;
        const semEndUntil = isSem2 ? '20270515T235959Z' : '20261215T235959Z';
        const dayMap = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5 };

        const refDate = new Date(semStartYear, semStartMonth, 4);
        while (refDate.getDay() !== 1) {
            refDate.setDate(refDate.getDate() + 1);
        }

        const escapeICS = (str) => (str || '').replace(/[\\,;]/g, (m) => "\\" + m).replace(/\n/g, "\\n");

        const icsRows = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//SlotSync IITGN//Timetable Generator//EN",
            "CALSCALE:GREGORIAN",
            "METHOD:PUBLISH",
            "X-WR-TIMEZONE:Asia/Kolkata",
            "BEGIN:VTIMEZONE",
            "TZID:Asia/Kolkata",
            "X-LIC-LOCATION:Asia/Kolkata",
            "BEGIN:STANDARD",
            "TZOFFSETFROM:+0530",
            "TZOFFSETTO:+0530",
            "TZNAME:IST",
            "DTSTART:19700101T000000",
            "END:STANDARD",
            "END:VTIMEZONE"
        ];

        const formatICSDate = (date, timeStr) => {
            const [h, m] = timeStr.split(':');
            const d = new Date(date);
            d.setHours(parseInt(h, 10), parseInt(m, 10), 0, 0);
            const pad = (n) => String(n).padStart(2, '0');
            return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
        };

        selectedCourses.forEach(c => {
            c.slots.forEach((s) => {
                const dayOffset = (dayMap[s.day] || 1) - 1;
                const eventDate = new Date(refDate);
                eventDate.setDate(refDate.getDate() + dayOffset);

                const uid = `iitgn-${currentSemId}-${c.code}-${s.day}-${s.start}@slotsync.local`;
                const summary = escapeICS(`${c.code}: ${c.name}`);
                const location = escapeICS(s.venue || 'IITGN Campus');
                const description = escapeICS(`Course: ${c.name}\nInstructor: ${c.instructor || 'TBA'}\nCredits: ${c.credits} (LTP: ${c.ltpc || '-'})\nSession: ${(s.type || 'Lecture').toUpperCase()}`);

                icsRows.push("BEGIN:VEVENT");
                icsRows.push(`UID:${uid}`);
                icsRows.push(`DTSTAMP:${stamp}`);
                icsRows.push(`SUMMARY:${summary}`);
                icsRows.push(`DESCRIPTION:${description}`);
                icsRows.push(`LOCATION:${location}`);
                icsRows.push(`DTSTART;TZID=Asia/Kolkata:${formatICSDate(eventDate, s.start)}`);
                icsRows.push(`DTEND;TZID=Asia/Kolkata:${formatICSDate(eventDate, s.end)}`);
                icsRows.push(`RRULE:FREQ=WEEKLY;UNTIL=${semEndUntil}`);

                icsRows.push("BEGIN:VALARM");
                icsRows.push("ACTION:DISPLAY");
                icsRows.push("DESCRIPTION:Class in 10 minutes");
                icsRows.push("TRIGGER:-PT10M");
                icsRows.push("END:VALARM");

                icsRows.push("END:VEVENT");
            });
        });

        customEvents.forEach((evt) => {
            (evt.days || []).forEach(day => {
                const dayOffset = (dayMap[day] || 1) - 1;
                const eventDate = new Date(refDate);
                eventDate.setDate(refDate.getDate() + dayOffset);

                const uid = `custom-${evt.title}-${day}-${evt.start}@slotsync.local`;
                icsRows.push("BEGIN:VEVENT");
                icsRows.push(`UID:${uid}`);
                icsRows.push(`DTSTAMP:${stamp}`);
                icsRows.push(`SUMMARY:${escapeICS(evt.title)}`);
                icsRows.push(`LOCATION:Personal`);
                icsRows.push(`DTSTART;TZID=Asia/Kolkata:${formatICSDate(eventDate, evt.start)}`);
                icsRows.push(`DTEND;TZID=Asia/Kolkata:${formatICSDate(eventDate, evt.end)}`);
                icsRows.push(`RRULE:FREQ=WEEKLY;UNTIL=${semEndUntil}`);
                icsRows.push("END:VEVENT");
            });
        });

        icsRows.push("END:VCALENDAR");

        const blob = new Blob([icsRows.join("\r\n")], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `IITGN-Schedule-${currentSemId}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast('iCalendar (.ics) exported.', 'success');
    }

    function handleShareLink() {
        const codes = Array.from(selectedCourses.keys());
        const url = new URL(window.location.origin + window.location.pathname);
        url.searchParams.set('sem', currentSemId);
        if (codes.length > 0) url.searchParams.set('courses', codes.join(','));

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url.href)
                .then(() => showToast('Share link copied to clipboard.', 'success'))
                .catch(() => prompt('Copy this timetable link:', url.href));
        } else {
            prompt('Copy this timetable link:', url.href);
        }
    }

    async function handleQRCode() {
        const codes = Array.from(selectedCourses.keys());
        const url = new URL(window.location.origin + window.location.pathname);
        url.searchParams.set('sem', currentSemId);
        if (codes.length > 0) url.searchParams.set('courses', codes.join(','));

        const modal = document.createElement('div');
        modal.className = 'modal-backdrop';
        modal.innerHTML = `
            <div class="modal-card surface-card" style="text-align:center;max-width:360px;">
                <h3>Scan Schedule QR Code</h3>
                <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Scan with your camera to open this schedule on mobile</p>
                <div id="qrcode-box" style="margin:16px auto;display:inline-block;background:white;padding:12px;border-radius:10px;min-width:214px;min-height:214px;color:#0f172a;font-size:0.8rem;display:inline-flex;align-items:center;justify-content:center;">Loading QR code...</div>
                <div><button class="ui-button primary" id="close-qr-btn">Done</button></div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('#close-qr-btn').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

        const qrBox = modal.querySelector('#qrcode-box');
        try {
            if (typeof QRCode === 'undefined') {
                await loadExternalScript(QRCODE_URL, QRCODE_SRI);
            }
            if (!modal.isConnected) return;
            qrBox.textContent = '';
            new QRCode(qrBox, {
                text: url.href,
                width: 190,
                height: 190
            });
        } catch (err) {
            console.error('Failed to lazy-load qrcodejs', err);
            if (modal.isConnected) {
                qrBox.textContent = 'Could not load QR generator. Use Copy Share Link instead.';
            }
        }
    }

    // --- Drafts Manager ---
    function openDraftsModal() {
        if (!draftsModal) return;
        renderDraftsList();
        draftsModal.classList.remove('hidden');
    }

    function closeDraftsModal() {
        if (!draftsModal) return;
        draftsModal.classList.add('hidden');
    }

    function renderDraftsList() {
        if (!draftsList) return;
        const drafts = readSavedDrafts();
        draftsList.innerHTML = '';

        if (drafts.length === 0) {
            draftsList.innerHTML = '<div class="empty-drafts-notice">No saved drafts yet. Save your current schedule above to compare options.</div>';
            return;
        }

        drafts.slice().reverse().forEach((d, revIdx) => {
            const actualIdx = drafts.length - 1 - revIdx;
            const card = document.createElement('div');
            card.className = 'draft-card';

            const count = Array.isArray(d.courses) ? d.courses.length : 0;
            const eventCount = Array.isArray(d.events) ? d.events.length : 0;
            const dateStr = d.date ? new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Saved';
            const semClass = d.sem === 'sem2' ? 'sem2' : 'sem1';
            const semLabel = semClass === 'sem2' ? 'Sem-II' : 'Sem-I';

            card.innerHTML = `
                <div class="draft-info">
                    <div class="draft-title-row">
                        <span class="draft-name">${escapeHtml(d.name || 'Untitled Draft')}</span>
                        <span class="draft-sem-badge ${semClass}">${semLabel}</span>
                    </div>
                    <div class="draft-meta">
                        <span>${count} courses</span>
                        <span>${eventCount} events</span>
                        <span>${escapeHtml(dateStr)}</span>
                    </div>
                </div>
                <div class="draft-actions">
                    <button class="ui-button primary btn-sm load-draft-btn" data-index="${actualIdx}">Load</button>
                    <button class="ui-button danger btn-sm delete-draft-btn" data-index="${actualIdx}" title="Delete draft">Delete</button>
                </div>
            `;
            draftsList.appendChild(card);
        });

        draftsList.querySelectorAll('.load-draft-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                loadDraftByIndex(parseInt(btn.dataset.index, 10));
            });
        });

        draftsList.querySelectorAll('.delete-draft-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                deleteDraftByIndex(parseInt(btn.dataset.index, 10));
            });
        });
    }

    function saveDraftWithName(customName) {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('Current schedule is empty. Add courses first.', 'warning');
            return;
        }

        const name = (customName || '').trim() || `Schedule Draft ${new Date().toLocaleDateString()}`;
        const draftData = {
            name,
            sem: currentSemId,
            date: new Date().toISOString(),
            courses: Array.from(selectedCourses.values()),
            events: customEvents
        };

        const existingDrafts = readSavedDrafts();
        existingDrafts.push(draftData);
        try {
            localStorage.setItem('saved_drafts', JSON.stringify(existingDrafts));
        } catch (e) {
            console.error('Could not save draft', e);
            showToast('Failed to save draft to browser storage.', 'error');
            return;
        }

        if (draftNameInput) draftNameInput.value = '';
        renderDraftsList();
        showToast(`Saved "${name}"`, 'success');
    }

    function loadDraftByIndex(idx) {
        const drafts = readSavedDrafts();
        const d = drafts[idx];
        if (!d) return;

        if (d.sem && (d.sem === 'sem1' || d.sem === 'sem2') && d.sem !== currentSemId) {
            switchSemester(d.sem);
        }

        selectedCourses.clear();
        if (Array.isArray(d.courses)) {
            d.courses.forEach(c => {
                if (!c || !c.code) return;
                const fullCourse = availableCourses.find(ac => ac.code.toLowerCase() === c.code.toLowerCase()) || c;
                selectedCourses.set(fullCourse.code, { ...fullCourse, palette: c.palette || getNextPalette() });
            });
        }

        customEvents = Array.isArray(d.events) ? d.events : [];
        persistCurrentState();
        renderSelectedCourses();
        renderTimetable();
        closeDraftsModal();
        showToast(`Loaded "${d.name || 'Untitled Draft'}"`, 'success');
    }

    function deleteDraftByIndex(idx) {
        const drafts = readSavedDrafts();
        if (idx >= 0 && idx < drafts.length) {
            const removed = drafts.splice(idx, 1);
            try {
                localStorage.setItem('saved_drafts', JSON.stringify(drafts));
            } catch (e) {
                console.error('Could not update drafts', e);
            }
            renderDraftsList();
            showToast(`Deleted "${removed[0]?.name || 'draft'}"`, 'info');
        }
    }

    function loadFromUrlParams() {
        const params = new URLSearchParams(window.location.search);
        const semParam = params.get('sem');
        const coursesParam = params.get('courses');
        const hasCoursesParam = Boolean(coursesParam && coursesParam.trim());

        if (semParam && (semParam === 'sem1' || semParam === 'sem2')) {
            initSemester(semParam, hasCoursesParam);
        } else {
            initSemester(currentSemId, hasCoursesParam);
        }

        if (hasCoursesParam) {
            const codes = coursesParam.split(',');
            codes.forEach(code => {
                const c = availableCourses.find(ac => ac.code.toLowerCase() === code.trim().toLowerCase());
                if (c) selectedCourses.set(c.code, { ...c, palette: getNextPalette() });
            });
            renderSelectedCourses();
            renderTimetable();
            showToast(`Loaded ${selectedCourses.size} courses from link`, 'success');
        }
    }

    // --- Global Keyboard Shortcuts ---
    document.addEventListener('keydown', (e) => {
        if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        } else if (e.key === 'Escape') {
            searchResults.classList.add('hidden');
            clearGhostPreview();
            if (courseModal) courseModal.classList.add('hidden');
            if (customEventModal) customEventModal.classList.add('hidden');
            if (resolverModal) resolverModal.classList.add('hidden');
            if (slotDrawer) slotDrawer.classList.add('hidden');
            if (draftsModal) draftsModal.classList.add('hidden');
        }
    });

    // --- Event Listeners ---
    semButtons.forEach(btn => btn.addEventListener('click', () => switchSemester(btn.dataset.sem)));
    if (quickPrintBtn) quickPrintBtn.addEventListener('click', () => window.print());

    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
        searchInput.addEventListener('focus', performSearch);
        searchInput.addEventListener('keydown', (e) => {
            if (searchResults.classList.contains('hidden') || currentDropdownCourses.length === 0) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = (keyboardIndex + 1) % currentDropdownCourses.length;
                setKeyboardHighlight(next);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prev = keyboardIndex <= 0 ? currentDropdownCourses.length - 1 : keyboardIndex - 1;
                setKeyboardHighlight(prev);
            } else if (e.key === 'Enter' && keyboardIndex >= 0 && currentDropdownCourses[keyboardIndex]) {
                e.preventDefault();
                selectDropdownCourse(currentDropdownCourses[keyboardIndex]);
            }
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearSearchBtn.classList.add('hidden');
            searchResults.classList.add('hidden');
            clearGhostPreview();
        });
    }

    deptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            deptChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeDept = chip.dataset.dept;
            performSearch();
        });
    });

    const allSubChip = document.querySelector('.sub-chip[data-filter="all"]');
    subChips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (chip.dataset.filter === 'all') {
                subChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeLevel = 'all';
                activeTime = 'all';
                activeSpecial = 'all';
            } else {
                if (allSubChip) allSubChip.classList.remove('active');
                if (chip.dataset.level) {
                    const nextVal = activeLevel === chip.dataset.level ? 'all' : chip.dataset.level;
                    document.querySelectorAll('.sub-chip[data-level]').forEach(c => c.classList.remove('active'));
                    if (nextVal !== 'all') chip.classList.add('active');
                    activeLevel = nextVal;
                } else if (chip.dataset.time) {
                    const nextVal = activeTime === chip.dataset.time ? 'all' : chip.dataset.time;
                    document.querySelectorAll('.sub-chip[data-time]').forEach(c => c.classList.remove('active'));
                    if (nextVal !== 'all') chip.classList.add('active');
                    activeTime = nextVal;
                } else if (chip.dataset.special) {
                    const nextVal = activeSpecial === chip.dataset.special ? 'all' : chip.dataset.special;
                    document.querySelectorAll('.sub-chip[data-special]').forEach(c => c.classList.remove('active'));
                    if (nextVal !== 'all') chip.classList.add('active');
                    activeSpecial = nextVal;
                }
                if (activeLevel === 'all' && activeTime === 'all' && activeSpecial === 'all' && allSubChip) {
                    allSubChip.classList.add('active');
                }
            }
            performSearch();
        });
    });

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if (selectedCourses.size === 0 && customEvents.length === 0) {
                showToast('Schedule is already empty.', 'info');
                return;
            }
            if (confirm('Clear all courses and activities?')) {
                selectedCourses.clear();
                customEvents = [];
                persistCurrentState();
                renderSelectedCourses();
                renderTimetable();
                if (!aiInsightsPanel.classList.contains('hidden')) renderAcademicInsights();
                showToast('Schedule cleared.', 'success');
            }
        });
    }

    mobileDayTabs.forEach(tab => {
        tab.addEventListener('click', () => applyMobileDayFilter(tab.dataset.day));
    });

    if (closeCourseModalBtn) closeCourseModalBtn.onclick = () => courseModal.classList.add('hidden');
    if (modalCloseBtn) modalCloseBtn.onclick = () => courseModal.classList.add('hidden');
    if (courseModal) courseModal.onclick = (e) => { if (e.target === courseModal) courseModal.classList.add('hidden'); };

    if (closeEventModalBtn) closeEventModalBtn.onclick = () => customEventModal.classList.add('hidden');
    if (cancelEventBtn) cancelEventBtn.onclick = () => customEventModal.classList.add('hidden');
    if (customEventModal) customEventModal.onclick = (e) => { if (e.target === customEventModal) customEventModal.classList.add('hidden'); };

    if (closeResolverModalBtn) closeResolverModalBtn.onclick = () => resolverModal.classList.add('hidden');
    if (resolverModal) resolverModal.onclick = (e) => { if (e.target === resolverModal) resolverModal.classList.add('hidden'); };

    if (closeDrawerBtn) closeDrawerBtn.onclick = () => { clearGhostPreview(); slotDrawer.classList.add('hidden'); };
    if (drawerOverlay) drawerOverlay.onclick = () => { clearGhostPreview(); slotDrawer.classList.add('hidden'); };

    if (openDraftsBtn) openDraftsBtn.addEventListener('click', openDraftsModal);
    if (closeDraftsModalBtn) closeDraftsModalBtn.onclick = closeDraftsModal;
    if (closeDraftsBtn) closeDraftsBtn.onclick = closeDraftsModal;
    if (draftsModal) draftsModal.onclick = (e) => { if (e.target === draftsModal) closeDraftsModal(); };
    if (saveCurrentDraftBtn) {
        saveCurrentDraftBtn.addEventListener('click', () => {
            saveDraftWithName(draftNameInput ? draftNameInput.value : '');
        });
    }

    // Startup
    initSyncTimestamp();
    initTheme();
    loadFromUrlParams();
});
