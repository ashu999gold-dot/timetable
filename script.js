/**
 * SlotSync • IIT Gandhinagar Timetable Generator
 * Full Application Controller
 * Handles Multi-Semester, Live Credit Tracking, In-Grid Conflict Resolution,
 * Slot Explorer, Custom Activities, and High-Resolution Multi-Format Exports.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Lenis Smooth Scrolling (Desktop only) ---
    let lenis = null;
    if (typeof Lenis !== 'undefined' && window.innerWidth > 850) {
        try {
            lenis = new Lenis({
                duration: 1.0,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smooth: true,
                mouseMultiplier: 1,
                touchMultiplier: 2
            });
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        } catch (e) {
            console.warn('Lenis init failed, fallback to native scroll', e);
        }
    }

    // --- Color Palette for Courses ---
    const COURSE_COLORS = [
        'rgba(239, 71, 111, 0.88)',  // Sunset Pink
        'rgba(17, 138, 178, 0.88)',  // Blue Lagoon
        'rgba(6, 214, 160, 0.88)',   // Caribbean Green
        'rgba(255, 209, 102, 0.88)', // Sunray Gold
        'rgba(162, 155, 254, 0.88)', // Lavender
        'rgba(255, 118, 117, 0.88)', // Coral
        'rgba(9, 132, 227, 0.88)',   // Electric Blue
        'rgba(0, 184, 148, 0.88)',   // Jade
        'rgba(108, 92, 231, 0.88)',  // Iris Violet
        'rgba(253, 121, 168, 0.88)'  // Soft Rose
    ];

    // --- Standard Time Slot Definitions (IITGN) ---
    const STANDARD_TIME_SLOTS = [
        { label: '8:30 – 9:50', start: '08:30', end: '09:50' },
        { label: '10:00 – 11:20', start: '10:00', end: '11:20' },
        { label: '11:30 – 12:50', start: '11:30', end: '12:50' },
        { label: 'LUNCH BREAK (13:00 – 14:00)', start: '13:00', end: '14:00', isBreak: true },
        { label: '14:00 – 15:20', start: '14:00', end: '15:20' },
        { label: '15:30 – 16:50', start: '15:30', end: '16:50' },
        { label: '17:00 – 18:20', start: '17:00', end: '18:20' }
    ];

    const EVENING_SLOT = { label: '18:30 – 19:50', start: '18:30', end: '19:50', isEvening: true };
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    // --- Application State ---
    let currentSemId = (typeof DEFAULT_SEMESTER_ID !== 'undefined') ? DEFAULT_SEMESTER_ID : 'sem2';
    let availableCourses = [];
    const selectedCourses = new Map(); // code -> courseObject
    let customEvents = []; // Array of custom event objects

    // Filters
    let activeDept = 'all';
    let activeLevel = 'all';
    let activeTime = 'all';
    let activeSpecial = 'all';
    let activeMobileDay = 'all';

    // --- DOM Elements ---
    const semButtons = document.querySelectorAll('.sem-btn');
    const activeSemDisplay = document.getElementById('active-sem-display');
    const exportSemLabel = document.getElementById('export-sem-label');
    const themeButtons = document.querySelectorAll('.theme-btn');
    const quickPrintBtn = document.getElementById('quick-print-btn');

    // Search & Filters
    const searchInput = document.getElementById('course-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const searchResults = document.getElementById('search-results');
    const voiceSearchBtn = document.getElementById('voice-search-btn');
    const deptChips = document.querySelectorAll('#dept-filter-row .filter-chip');
    const subChips = document.querySelectorAll('.sub-chip');

    // Selected Courses & Conflicts
    const selectedList = document.getElementById('selected-list');
    const courseCount = document.getElementById('course-count');
    const creditSummaryBar = document.getElementById('credit-summary-bar');
    const creditStatusBadge = document.getElementById('credit-status-badge');
    const conflictPanel = document.getElementById('conflict-panel');
    const conflictList = document.getElementById('conflict-list');

    // Action Buttons
    const generateBtn = document.getElementById('generate-btn');
    const clearAllBtn = document.getElementById('clear-all-btn');
    const addCustomEventBtn = document.getElementById('add-custom-event-btn');
    const optimizeBtn = document.getElementById('optimize-btn');

    // Panels & Drawers
    const aiInsightsPanel = document.getElementById('ai-insights-panel');
    const insightsContent = document.getElementById('insights-content');
    const closeInsightsBtn = document.getElementById('close-insights');
    const timetableGrid = document.getElementById('timetable-grid');
    const captureArea = document.getElementById('capture-area');
    const mobileDayTabs = document.querySelectorAll('.day-tab');

    // Export
    const exportDropdownBtn = document.getElementById('export-dropdown-btn');
    const exportMenu = document.getElementById('export-menu');
    const exportOptions = document.querySelectorAll('.export-option');

    // Modals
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

    let activeModalCourse = null;
    let activeSlotExplorerData = null;

    // --- Toast Notification System ---
    function showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };
        toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${message}</span>`;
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
                showToast(`Switched to ${theme === 'dark' ? 'Midnight Glass' : theme === 'light' ? 'Frost Light' : 'OLED Pure Black'}`, 'info', 1800);
            });
        });
    }

    function setTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });
    }

    // --- Semester Initialization & Switching ---
    function initSemester(semId, skipLoadStorage = false) {
        currentSemId = semId;

        // Update button states
        semButtons.forEach(b => b.classList.toggle('active', b.dataset.sem === semId));

        if (typeof SEMESTER_DATA !== 'undefined' && SEMESTER_DATA[semId]) {
            const semInfo = SEMESTER_DATA[semId];
            availableCourses = semInfo.courses || [];
            activeSemDisplay.textContent = semInfo.label;
            if (exportSemLabel) exportSemLabel.textContent = semInfo.label;

            // Load saved schedule for this semester
            if (!skipLoadStorage) {
                selectedCourses.clear();
                customEvents = [];

                const savedCoursesKey = `saved_schedule_${semId}`;
                const savedEventsKey = `saved_events_${semId}`;

                try {
                    const savedCourses = localStorage.getItem(savedCoursesKey);
                    if (savedCourses) {
                        const parsed = JSON.parse(savedCourses);
                        parsed.forEach(c => {
                            // Find matching course in current semester dataset
                            const full = availableCourses.find(ac => ac.code === c.code) || c;
                            selectedCourses.set(full.code, { ...full, color: c.color || getNextColor() });
                        });
                    }

                    const savedEvents = localStorage.getItem(savedEventsKey);
                    if (savedEvents) {
                        customEvents = JSON.parse(savedEvents);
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

        // Save current semester state before switching
        persistCurrentState();

        initSemester(newSemId);
        showToast(`Switched to ${SEMESTER_DATA[newSemId]?.label || newSemId}`, 'success', 2200);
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

    function getNextColor() {
        return COURSE_COLORS[selectedCourses.size % COURSE_COLORS.length];
    }

    // --- Live Academic Credit Metrics ---
    function updateAcademicMetrics() {
        const metrics = AIUtils.calculateAcademicMetrics(selectedCourses, customEvents);

        courseCount.textContent = `(${metrics.courseCount})`;
        creditSummaryBar.innerHTML = `
            <span class="credit-counter"><strong>${metrics.totalCredits.toFixed(1)}</strong> Credits</span>
            <span class="credit-status-pill ${metrics.loadBadgeClass}">${metrics.loadStatus}</span>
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

            // If empty and no filters
            if (query.length < 2 && activeDept === 'all' && activeLevel === 'all' && activeTime === 'all' && activeSpecial === 'all') {
                searchResults.classList.add('hidden');
                return;
            }

            let filtered = availableCourses;

            // Department filter
            if (activeDept !== 'all') {
                filtered = filtered.filter(c => c.dept === activeDept);
            }

            // Level filter
            if (activeLevel !== 'all') {
                filtered = filtered.filter(c => c.level === activeLevel);
            }

            // Special filter
            if (activeSpecial === 'minor') {
                filtered = filtered.filter(c => c.minor && c.minor.length > 0);
            } else if (activeSpecial === 'elective') {
                filtered = filtered.filter(c => c.hss_bs && c.hss_bs.length > 0);
            }

            // Time preference filter
            if (activeTime !== 'all') {
                filtered = AIUtils.filterByTimePreference(filtered, activeTime);
            }

            // Query matching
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
        }, 80);
    }

    function renderDropdown(courses) {
        searchResults.innerHTML = '';
        if (courses.length === 0) {
            searchResults.innerHTML = `<div class="empty-state">No matching courses found in ${SEMESTER_DATA[currentSemId]?.label || 'semester'}</div>`;
            searchResults.classList.remove('hidden');
            return;
        }

        courses.forEach(c => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.setAttribute('role', 'option');

            const isAlreadySelected = selectedCourses.has(c.code);
            const slotPreview = c.slots.length > 0 
                ? c.slots.map(s => s.slot_code).filter((v, i, a) => a.indexOf(v) === i).join(', ') 
                : 'No slots';

            item.innerHTML = `
                <div class="dd-left">
                    <div class="dd-top-line">
                        <span class="dd-code">${c.code}</span>
                        <span class="dd-ltpc">${c.ltpc || 'Credits: ' + c.credits}</span>
                    </div>
                    <div class="dd-name">${c.name}</div>
                    <div class="dd-meta">👨‍🏫 ${c.instructor || 'TBA'}</div>
                </div>
                <div class="dd-right">
                    <span class="dd-slots-preview">Slots: ${slotPreview}</span>
                    <button class="dd-add-btn">${isAlreadySelected ? '✓ Selected' : '+ Add'}</button>
                </div>
            `;

            item.addEventListener('click', () => {
                if (!isAlreadySelected) {
                    addCourse(c);
                    searchInput.value = '';
                    if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
                    searchResults.classList.add('hidden');
                } else {
                    showToast(`${c.code} is already in your schedule`, 'info', 2000);
                }
            });

            searchResults.appendChild(item);
        });

        searchResults.classList.remove('hidden');
    }

    // --- Course Selection Management ---
    function addCourse(course) {
        if (selectedCourses.has(course.code)) {
            showToast(`${course.code} is already selected.`, 'warning');
            return;
        }

        const color = getNextColor();
        selectedCourses.set(course.code, { ...course, color });

        persistCurrentState();
        renderSelectedCourses();
        renderTimetable();
        showToast(`Added ${course.code}: ${course.name}`, 'success', 2000);
    }

    function removeCourse(code) {
        if (selectedCourses.has(code)) {
            selectedCourses.delete(code);
            persistCurrentState();
            renderSelectedCourses();
            renderTimetable();
            showToast(`Removed ${code}`, 'info', 1800);
        }
    }

    function renderSelectedCourses() {
        selectedList.innerHTML = '';

        if (selectedCourses.size === 0 && customEvents.length === 0) {
            selectedList.innerHTML = `<p class="empty-state">No courses selected yet. Use the search box above or browse departments.</p>`;
            conflictPanel.classList.add('hidden');
            updateAcademicMetrics();
            return;
        }

        // Render courses
        selectedCourses.forEach((c, code) => {
            const item = document.createElement('div');
            item.className = 'selected-item';
            item.style.borderLeft = `4px solid ${c.color}`;

            item.innerHTML = `
                <div class="sel-info">
                    <div class="sel-code-line">
                        <span class="sel-code">${c.code}</span>
                        <span class="sel-cred">${c.credits} Cr</span>
                    </div>
                    <span class="sel-name" title="${c.name}">${c.name}</span>
                </div>
                <button class="remove-btn" title="Remove Course">×</button>
            `;

            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                removeCourse(code);
            });

            item.addEventListener('click', () => openCourseModal(c));
            selectedList.appendChild(item);
        });

        // Render custom events
        customEvents.forEach((evt, idx) => {
            const item = document.createElement('div');
            item.className = 'selected-item';
            item.style.borderLeft = `4px dashed ${evt.color}`;

            item.innerHTML = `
                <div class="sel-info">
                    <div class="sel-code-line">
                        <span class="sel-code">${evt.title}</span>
                        <span class="sel-cred">Activity</span>
                    </div>
                    <span class="sel-name">${evt.days.join(', ')} (${evt.start} – ${evt.end})</span>
                </div>
                <button class="remove-btn" title="Remove Activity">×</button>
            `;

            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                customEvents.splice(idx, 1);
                persistCurrentState();
                renderSelectedCourses();
                renderTimetable();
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
                    🚨 <strong>${c.course1}</strong> clashes with <strong>${c.course2}</strong> on <strong>${c.day}</strong> (${c.time1})
                </div>
                <button class="conflict-resolve-btn" data-c1="${c.course1}" data-c2="${c.course2}">⚡ Resolve</button>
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
            div.style.marginBottom = '20px';
            div.innerHTML = `<h4>Options for ${code}</h4>`;

            if (res.sections.length > 0) {
                const secGroup = document.createElement('div');
                secGroup.innerHTML = `<p style="font-size:0.8rem;color:var(--text-secondary);margin:8px 0;">Alternative Clash-Free Sections:</p>`;
                res.sections.forEach(s => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${s.code}</strong> (${s.name})
                            <div style="font-size:0.75rem;color:var(--text-muted);">${s.slots.map(sl => sl.day + ' ' + sl.start).join(', ')}</div>
                        </div>
                        <button class="glass-button primary" style="padding:4px 10px;font-size:0.78rem;">Swap to This Section</button>
                    `;
                    row.querySelector('button').onclick = () => {
                        selectedCourses.delete(code);
                        selectedCourses.set(s.code, { ...s, color: getNextColor() });
                        persistCurrentState();
                        renderSelectedCourses();
                        renderTimetable();
                        resolverModal.classList.add('hidden');
                        showToast(`Swapped ${code} for ${s.code}! Clash resolved.`, 'success');
                    };
                    secGroup.appendChild(row);
                });
                div.appendChild(secGroup);
            }

            if (res.alternatives.length > 0) {
                const altGroup = document.createElement('div');
                altGroup.innerHTML = `<p style="font-size:0.8rem;color:var(--text-secondary);margin:8px 0;">Clash-Free Electives in ${selectedCourses.get(code)?.dept || 'Department'}:</p>`;
                res.alternatives.forEach(alt => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${alt.code}</strong>: ${alt.name} (${alt.credits} Cr)
                            <div style="font-size:0.75rem;color:var(--text-muted);">${alt.slots.map(sl => sl.day + ' ' + sl.start).join(', ')}</div>
                        </div>
                        <button class="glass-button secondary" style="padding:4px 10px;font-size:0.78rem;">Swap Course</button>
                    `;
                    row.querySelector('button').onclick = () => {
                        selectedCourses.delete(code);
                        selectedCourses.set(alt.code, { ...alt, color: getNextColor() });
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
            removeBtn.className = 'glass-button danger';
            removeBtn.style.marginTop = '10px';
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

    // --- Timetable Grid Construction & Rendering ---
    function initGridSkeleton() {
        timetableGrid.innerHTML = '';

        // Check if any evening slot is needed
        const hasEvening = Array.from(selectedCourses.values()).some(c =>
            c.slots.some(s => s.start >= '18:00')
        ) || customEvents.some(e => e.start >= '18:00');

        const activeTimeSlots = hasEvening 
            ? [...STANDARD_TIME_SLOTS, EVENING_SLOT]
            : STANDARD_TIME_SLOTS;

        // 1. Header Corner
        const corner = document.createElement('div');
        corner.className = 'grid-header corner';
        corner.textContent = 'TIME';
        timetableGrid.appendChild(corner);

        // Header Days
        DAYS.forEach(day => {
            const h = document.createElement('div');
            h.className = 'grid-header';
            h.dataset.day = day;
            h.textContent = day.toUpperCase();
            timetableGrid.appendChild(h);
        });

        // 2. Rows
        activeTimeSlots.forEach((slot, rowIndex) => {
            // Time Label Cell
            const timeLabel = document.createElement('div');
            timeLabel.className = 'time-label';

            if (slot.isBreak) {
                timeLabel.innerHTML = `<span class="time-start">13:00</span><span class="time-end">14:00</span>`;
                timetableGrid.appendChild(timeLabel);

                const breakCell = document.createElement('div');
                breakCell.className = 'break-cell';
                breakCell.textContent = '☕ LUNCH BREAK (13:00 – 14:00)';
                breakCell.style.gridColumn = '2 / span 5';
                timetableGrid.appendChild(breakCell);
            } else {
                timeLabel.innerHTML = `
                    <span class="time-start">${slot.start}</span>
                    <span class="time-end">${slot.end}</span>
                `;
                timetableGrid.appendChild(timeLabel);

                DAYS.forEach(day => {
                    const cell = document.createElement('div');
                    cell.className = 'grid-cell';
                    cell.dataset.day = day;
                    cell.dataset.slotIndex = rowIndex;
                    cell.dataset.start = slot.start;
                    cell.dataset.end = slot.end;

                    // Slot watermark code
                    const slotCode = getStandardSlotCode(day, slot.start);
                    if (slotCode) cell.dataset.slotCode = slotCode;

                    // Click empty cell to trigger Slot Explorer
                    cell.addEventListener('click', (e) => {
                        if (e.target === cell) {
                            openSlotExplorer(day, slot.start, slot.end, slotCode);
                        }
                    });

                    timetableGrid.appendChild(cell);
                });
            }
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

        // Detect conflicts for styling
        const conflicts = AIUtils.detectConflicts(selectedCourses, customEvents);
        const clashingCodes = new Set();
        conflicts.forEach(c => {
            clashingCodes.add(c.course1);
            clashingCodes.add(c.course2);
        });

        // Collect all items to render: { day, start, end, duration, course/event, type }
        const gridItemsByCell = {}; // "Monday-08:30" -> Array of items

        // 1. Add course slots
        selectedCourses.forEach(c => {
            c.slots.forEach(s => {
                const cell = findBestGridCell(s.day, s.start);
                if (!cell) return;
                const key = `${cell.dataset.day}-${cell.dataset.start}`;
                if (!gridItemsByCell[key]) gridItemsByCell[key] = [];
                gridItemsByCell[key].push({
                    item: c,
                    slot: s,
                    isCustom: false,
                    hasClash: clashingCodes.has(c.code)
                });
            });
        });

        // 2. Add custom events
        customEvents.forEach(evt => {
            evt.days.forEach(day => {
                const cell = findBestGridCell(day, evt.start);
                if (!cell) return;
                const key = `${cell.dataset.day}-${cell.dataset.start}`;
                if (!gridItemsByCell[key]) gridItemsByCell[key] = [];
                gridItemsByCell[key].push({
                    item: evt,
                    slot: { start: evt.start, end: evt.end, venue: 'Personal' },
                    isCustom: true,
                    hasClash: clashingCodes.has(evt.title)
                });
            });
        });

        // Render cards into matching grid cells
        Object.keys(gridItemsByCell).forEach(key => {
            const [day, startTime] = key.split('-');
            const cell = document.querySelector(`.grid-cell[data-day="${day}"][data-start="${startTime}"]`);
            if (!cell) return;

            const items = gridItemsByCell[key];
            const count = items.length;

            items.forEach((entry, idx) => {
                const card = createCourseCard(entry, count, idx);
                cell.appendChild(card);
            });
        });

        // Apply mobile day filter if active
        applyMobileDayFilter(activeMobileDay);
    }

    function findBestGridCell(day, time) {
        // Find grid cell on that day with start <= time < end
        const cells = Array.from(document.querySelectorAll(`.grid-cell[data-day="${day}"]`));
        return cells.find(c => {
            const start = c.dataset.start;
            const end = c.dataset.end;
            return AIUtils.compareTime(time, start) >= 0 && AIUtils.compareTime(time, end) < 0;
        }) || cells[0];
    }

    function createCourseCard(entry, totalCount, index) {
        const { item, slot, isCustom, hasClash } = entry;
        const card = document.createElement('div');
        card.className = `course-card ${isCustom ? 'custom-event' : ''} ${hasClash ? 'has-clash' : ''}`;
        card.style.backgroundColor = item.color;

        // Multi-card horizontal positioning
        if (totalCount > 1) {
            const widthPct = 100 / totalCount;
            const leftPct = widthPct * index;
            card.style.width = `calc(${widthPct}% - 4px)`;
            card.style.left = `calc(${leftPct}% + 2px)`;
        } else {
            card.style.width = 'calc(100% - 4px)';
            card.style.left = '2px';
        }

        const typeBadge = isCustom 
            ? '<span class="card-badge" style="background:#7928ca;">EVENT</span>' 
            : (slot.type === 'lab' ? '<span class="card-badge" style="background:#e67e22;">LAB</span>' 
               : slot.type === 'tutorial' ? '<span class="card-badge" style="background:#27ae60;">TUT</span>' : '');

        card.innerHTML = `
            <div class="card-top">
                <span class="card-code">${item.code || item.title}</span>
                ${typeBadge}
            </div>
            <div class="card-title">${item.name || ''}</div>
            <div class="card-bottom">
                <span class="card-venue" title="${slot.venue || 'TBA'}">📍 ${slot.venue || 'TBA'}</span>
                <span>${slot.start}</span>
            </div>
        `;

        card.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isCustom) {
                if (confirm(`Remove custom event "${item.title}"?`)) {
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

    // --- Mobile Day Filtering ---
    function applyMobileDayFilter(day) {
        activeMobileDay = day;

        mobileDayTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.day === day);
        });

        if (day === 'all') {
            timetableGrid.classList.remove('single-day-mode');
            document.querySelectorAll('.grid-header, .grid-cell').forEach(el => el.classList.remove('active-day-col'));
        } else {
            timetableGrid.classList.add('single-day-mode');
            document.querySelectorAll(`.grid-header[data-day="${day}"], .grid-cell[data-day="${day}"]`).forEach(el => {
                el.classList.add('active-day-col');
            });
        }
    }

    // --- Interactive Slot Explorer ("What fits here?") ---
    function openSlotExplorer(day, start, end, slotCode) {
        activeSlotExplorerData = { day, start, end, slotCode };
        explorerTitle.textContent = `Courses in Slot ${slotCode || ''}`;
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
            slotCoursesList.innerHTML = `<p class="empty-state">No courses offered in this slot match your current filters.</p>`;
            return;
        }

        available.forEach(c => {
            const row = document.createElement('div');
            row.className = 'slot-course-item';

            row.innerHTML = `
                <div>
                    <strong>${c.code}</strong> (${c.credits} Cr)
                    <div style="font-size:0.82rem;color:var(--text-secondary);">${c.name}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted);">👨‍🏫 ${c.instructor || 'TBA'} • 📍 ${c.slots.find(s => s.day === day)?.venue || 'TBA'}</div>
                </div>
                <button class="glass-button primary" style="padding:6px 12px;font-size:0.8rem;">+ Add</button>
            `;

            row.querySelector('button').addEventListener('click', () => {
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
                <td style="padding:4px 8px;font-weight:600;">${s.day}</td>
                <td style="padding:4px 8px;">${s.start} – ${s.end}</td>
                <td style="padding:4px 8px;"><span class="card-badge">${(s.type || 'Lecture').toUpperCase()}</span></td>
                <td style="padding:4px 8px;">${s.venue || 'TBA'}</td>
            </tr>
        `).join('');

        body.innerHTML = `
            <div class="meta-row"><span class="label">Structure (L-T-P-C)</span><span class="val">${c.ltpc || '-'} (${c.credits} Credits)</span></div>
            <div class="meta-row"><span class="label">Instructor & Tutors</span><span class="val">${c.instructor || 'TBA'}</span></div>
            <div class="meta-row"><span class="label">Level</span><span class="val">${c.level}</span></div>
            ${c.prereq ? `<div class="meta-row"><span class="label">Prerequisites</span><span class="val">${c.prereq}</span></div>` : ''}
            ${c.minor ? `<div class="meta-row"><span class="label">Minor Eligibility</span><span class="val">${c.minor}</span></div>` : ''}
            ${c.hss_bs ? `<div class="meta-row"><span class="label">Elective Classification</span><span class="val">${c.hss_bs}</span></div>` : ''}
            ${c.remarks ? `<div class="meta-row"><span class="label">Remarks</span><span class="val">${c.remarks}</span></div>` : ''}
            ${c.course_plan ? `<div class="meta-row"><span class="label">Syllabus / Course Plan</span><span class="val"><a href="${c.course_plan}" target="_blank" style="color:var(--accent-color);">View Course Plan ↗</a></span></div>` : ''}

            <div style="margin-top:12px;">
                <span class="label" style="display:block;margin-bottom:8px;">Scheduled Sessions:</span>
                <table style="width:100%;border-collapse:collapse;font-size:0.8rem;background:rgba(0,0,0,0.2);border-radius:8px;overflow:hidden;">
                    <thead>
                        <tr style="background:rgba(255,255,255,0.06);text-align:left;">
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

    // --- Custom Activities / Commitments Modal ---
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
            const color = document.getElementById('event-color').value;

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

            customEventModal.classList.add('hidden');
            customEventForm.reset();
            showToast(`Added activity "${title}"`, 'success');
        });
    }

    // --- Academic Workload & Study Optimizer Panel ---
    if (optimizeBtn) {
        optimizeBtn.addEventListener('click', () => {
            renderAcademicInsights();
            aiInsightsPanel.classList.toggle('hidden');
            if (!aiInsightsPanel.classList.contains('hidden')) {
                aiInsightsPanel.scrollIntoView({ behavior: 'smooth' });
            }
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
            insightsContent.innerHTML = `<p class="empty-state">${analysis.message}</p>`;
            return;
        }

        const { metrics, studyBlocks, fatigueAlerts, freeWindows, summary } = analysis;

        // Day workload bar chart
        const dayEntries = Object.entries(metrics.dayWorkload);
        const maxDayHrs = Math.max(...dayEntries.map(([_, d]) => d.hours), 1);
        const barsHtml = dayEntries.map(([day, data]) => {
            const pct = Math.round((data.hours / maxDayHrs) * 100);
            const barColor = data.hours === 0 ? 'rgba(255,255,255,0.15)' : data.hours <= 3 ? '#06d6a0' : data.hours <= 5 ? '#4facfe' : '#ff4757';
            return `
                <div class="day-bar-col">
                    <span class="day-bar-val">${data.hours}h</span>
                    <div class="day-bar" style="height:${Math.max(pct, 4)}%;background:${barColor};" title="${day}: ${data.hours}h across ${data.classes} classes"></div>
                    <span class="day-bar-label">${day.slice(0, 3)}</span>
                </div>
            `;
        }).join('');

        insightsContent.innerHTML = `
            <div class="insights-grid">
                <div class="insight-metric-card">
                    <h4>Credit Registration</h4>
                    <div class="insight-big-val">${metrics.totalCredits.toFixed(1)} <span style="font-size:1rem;color:var(--text-muted);">Credits</span></div>
                    <div class="insight-sub-val">${metrics.loadAdvice}</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Weekly Contact Hours</h4>
                    <div class="insight-big-val">${metrics.weeklyContactHours} <span style="font-size:1rem;color:var(--text-muted);">Hrs/Week</span></div>
                    <div class="insight-sub-val">Lectures: ${metrics.totalLectureHrs}h • Tutorials: ${metrics.totalTutorialHrs}h • Labs: ${metrics.totalLabHrs}h</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Free Windows</h4>
                    <div class="insight-big-val">${freeWindows.length} <span style="font-size:1rem;color:var(--text-muted);">Half-Days</span></div>
                    <div class="insight-sub-val">${freeWindows.map(f => f.day + ' (' + f.period + ')').join(', ') || 'No completely free half-days'}</div>
                </div>

                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>Daily Class Distribution</h4>
                    <div class="day-chart">${barsHtml}</div>
                </div>

                ${studyBlocks.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>📖 Optimized Deep Work & Study Blocks</h4>
                    <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                        ${studyBlocks.slice(0, 5).map(b => `
                            <div style="background:rgba(0,0,0,0.2);padding:10px 14px;border-radius:8px;font-size:0.85rem;">
                                <strong>${b.day} @ ${b.start} – ${b.end} (${b.durationStr})</strong>
                                <span style="display:block;color:var(--text-secondary);margin-top:2px;">${b.note} (Between ${b.afterCourse} and ${b.beforeCourse})</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                ${fatigueAlerts.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;border-color:rgba(255,71,87,0.4);">
                    <h4 style="color:#ff6b81;">⚠️ Class Fatigue Warnings</h4>
                    <ul style="padding-left:20px;font-size:0.85rem;color:var(--text-secondary);margin-top:8px;">
                        ${fatigueAlerts.map(a => `<li>${a.message}</li>`).join('')}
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
            if (action === 'save-draft') handleSaveDraft();
        });
    });

    // Close menus and dropdowns on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.add('hidden');
        }
        if (!e.target.closest('.export-controls') && exportMenu) {
            exportMenu.classList.add('hidden');
        }
    });

    // Image Export (Desktop 16:9, Mobile 9:16, Clean Paper)
    function exportImage(format) {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('Add some courses before exporting.', 'warning');
            return;
        }

        const brandingBar = document.getElementById('export-branding-bar');
        if (brandingBar) brandingBar.classList.remove('hidden');

        showToast('Generating high-resolution schedule image...', 'info', 2000);

        const origBg = captureArea.style.background;
        const origWidth = captureArea.style.width;

        if (format === 'desktop') {
            captureArea.style.width = '1280px';
            captureArea.style.background = '#0f0c29';
        } else if (format === 'mobile') {
            captureArea.style.width = '720px';
            captureArea.style.background = '#0f0c29';
        } else if (format === 'paper') {
            captureArea.style.width = '1200px';
            captureArea.style.background = '#ffffff';
        }

        setTimeout(() => {
            html2canvas(captureArea, {
                scale: 2.5,
                backgroundColor: format === 'paper' ? '#ffffff' : '#0f0c29',
                useCORS: true
            }).then(canvas => {
                const link = document.createElement('a');
                link.download = `IITGN-Timetable-${currentSemId}-${Date.now()}.png`;
                link.href = canvas.toDataURL('image/png', 1.0);
                link.click();

                // Cleanup
                captureArea.style.background = origBg;
                captureArea.style.width = origWidth;
                if (brandingBar) brandingBar.classList.add('hidden');
                showToast('Image exported successfully!', 'success');
            }).catch(err => {
                console.error('Export error', err);
                captureArea.style.background = origBg;
                captureArea.style.width = origWidth;
                if (brandingBar) brandingBar.classList.add('hidden');
                showToast('Image generation failed. Try standard browser print (Ctrl+P)', 'error');
            });
        }, 300);
    }

    // RFC 5545 Compliant iCalendar (.ics) Export with Asia/Kolkata Timezone & Alarms
    function exportCalendar() {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('No courses to export.', 'warning');
            return;
        }

        const now = new Date();
        const stamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

        // Semester academic calendar window (Sem-II: Jan to May 2027; Sem-I: Aug to Dec 2026)
        const isSem2 = currentSemId === 'sem2';
        const semStartYear = isSem2 ? 2027 : 2026;
        const semStartMonth = isSem2 ? 0 : 7; // Jan (0) or Aug (7)
        const semEndUntil = isSem2 ? '20270515T235959Z' : '20261215T235959Z';

        const dayMap = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5 };

        // Find reference date for the first Monday of semester
        const refDate = new Date(semStartYear, semStartMonth, 4); // First week
        while (refDate.getDay() !== 1) {
            refDate.setDate(refDate.getDate() + 1);
        }

        const escapeICS = (str) => {
            return (str || '').replace(/[\\,;]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
        };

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

        // Helper to format date in YYYYMMDDTHHMMSS
        const formatICSDate = (date, timeStr) => {
            const [h, m] = timeStr.split(':');
            const d = new Date(date);
            d.setHours(parseInt(h, 10), parseInt(m, 10), 0, 0);

            const pad = (n) => String(n).padStart(2, '0');
            return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
        };

        // Course Events
        selectedCourses.forEach(c => {
            c.slots.forEach((s, idx) => {
                const dayOffset = (dayMap[s.day] || 1) - 1;
                const eventDate = new Date(refDate);
                eventDate.setDate(refDate.getDate() + dayOffset);

                const uid = `iitgn-${currentSemId}-${c.code}-${s.day}-${s.start}@slotsync.local`;
                const summary = escapeICS(`${c.code}: ${c.name}`);
                const location = escapeICS(s.venue || 'IITGN Campus');
                const description = escapeICS(`Course: ${c.name}\\nInstructor: ${c.instructor || 'TBA'}\\nCredits: ${c.credits} (LTP: ${c.ltpc || '-'})\\nSession: ${(s.type || 'Lecture').toUpperCase()}`);

                icsRows.push("BEGIN:VEVENT");
                icsRows.push(`UID:${uid}`);
                icsRows.push(`DTSTAMP:${stamp}`);
                icsRows.push(`SUMMARY:${summary}`);
                icsRows.push(`DESCRIPTION:${description}`);
                icsRows.push(`LOCATION:${location}`);
                icsRows.push(`DTSTART;TZID=Asia/Kolkata:${formatICSDate(eventDate, s.start)}`);
                icsRows.push(`DTEND;TZID=Asia/Kolkata:${formatICSDate(eventDate, s.end)}`);
                icsRows.push(`RRULE:FREQ=WEEKLY;UNTIL=${semEndUntil}`);

                // 10 minute alarm before class
                icsRows.push("BEGIN:VALARM");
                icsRows.push("ACTION:DISPLAY");
                icsRows.push("DESCRIPTION:Class in 10 minutes");
                icsRows.push("TRIGGER:-PT10M");
                icsRows.push("END:VALARM");

                icsRows.push("END:VEVENT");
            });
        });

        // Custom Events
        customEvents.forEach((evt, idx) => {
            evt.days.forEach(day => {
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

        const icsContent = icsRows.join("\r\n");
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `IITGN-Schedule-${currentSemId}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast('📅 iCalendar exported with IST timezone & class alarms!', 'success');
    }

    // Shareable URL
    function handleShareLink() {
        const codes = Array.from(selectedCourses.keys());
        const url = new URL(window.location.origin + window.location.pathname);
        url.searchParams.set('sem', currentSemId);
        if (codes.length > 0) url.searchParams.set('courses', codes.join(','));

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url.href)
                .then(() => showToast('🔗 Shareable timetable link copied to clipboard!', 'success'))
                .catch(() => prompt('Copy this timetable link:', url.href));
        } else {
            prompt('Copy this timetable link:', url.href);
        }
    }

    // QR Code Generation
    function handleQRCode() {
        const codes = Array.from(selectedCourses.keys());
        const url = new URL(window.location.origin + window.location.pathname);
        url.searchParams.set('sem', currentSemId);
        if (codes.length > 0) url.searchParams.set('courses', codes.join(','));

        const modal = document.createElement('div');
        modal.className = 'modal-backdrop';
        modal.innerHTML = `
            <div class="modal-card" style="text-align:center;">
                <h3>Scan Schedule QR Code</h3>
                <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:4px;">Scan with your mobile camera to open this exact schedule</p>
                <div id="qrcode-box" style="margin:20px auto;display:inline-block;background:white;padding:12px;border-radius:12px;"></div>
                <div><button class="glass-button primary" id="close-qr-btn">Done</button></div>
            </div>
        `;
        document.body.appendChild(modal);

        if (typeof QRCode !== 'undefined') {
            new QRCode(document.getElementById('qrcode-box'), {
                text: url.href,
                width: 200,
                height: 200
            });
        }

        modal.querySelector('#close-qr-btn').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    }

    // Schedule Drafts
    function handleSaveDraft() {
        const name = prompt('Enter a name for this schedule draft:', `Schedule Draft ${new Date().toLocaleDateString()}`);
        if (!name) return;

        const draftData = {
            name,
            sem: currentSemId,
            date: new Date().toISOString(),
            courses: Array.from(selectedCourses.values()),
            events: customEvents
        };

        const existingDrafts = JSON.parse(localStorage.getItem('saved_drafts') || '[]');
        existingDrafts.push(draftData);
        localStorage.setItem('saved_drafts', JSON.stringify(existingDrafts));
        showToast(`Draft "${name}" saved!`, 'success');
    }

    // Load from URL query parameters if present
    function loadFromUrlParams() {
        const params = new URLSearchParams(window.location.search);
        const semParam = params.get('sem');
        const coursesParam = params.get('courses');

        if (semParam && (semParam === 'sem1' || semParam === 'sem2')) {
            initSemester(semParam, true);
        } else {
            initSemester(currentSemId);
        }

        if (coursesParam) {
            const codes = coursesParam.split(',');
            codes.forEach(code => {
                const c = availableCourses.find(ac => ac.code.toLowerCase() === code.trim().toLowerCase());
                if (c) selectedCourses.set(c.code, { ...c, color: getNextColor() });
            });
            renderSelectedCourses();
            renderTimetable();
            showToast(`Loaded ${selectedCourses.size} courses from link`, 'success');
        }
    }

    // --- Wire All DOM Event Handlers ---

    // Semester Buttons
    semButtons.forEach(btn => {
        btn.addEventListener('click', () => switchSemester(btn.dataset.sem));
    });

    // Quick Print (Ctrl+P)
    if (quickPrintBtn) {
        quickPrintBtn.addEventListener('click', () => window.print());
    }

    // Search Input
    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
        searchInput.addEventListener('focus', performSearch);
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearSearchBtn.classList.add('hidden');
            searchResults.classList.add('hidden');
        });
    }

    // Voice Search
    if (voiceSearchBtn) {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;

            voiceSearchBtn.addEventListener('click', () => {
                recognition.start();
                voiceSearchBtn.classList.add('recording');
            });
            recognition.onresult = (e) => {
                searchInput.value = e.results[0][0].transcript;
                voiceSearchBtn.classList.remove('recording');
                performSearch();
            };
            recognition.onerror = () => voiceSearchBtn.classList.remove('recording');
            recognition.onend = () => voiceSearchBtn.classList.remove('recording');
        } else {
            voiceSearchBtn.style.display = 'none';
        }
    }

    // Department Filter Chips
    deptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            deptChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeDept = chip.dataset.dept;
            performSearch();
        });
    });

    // Secondary Filter Chips (Levels, Time, Special)
    subChips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (chip.dataset.filter === 'all') {
                subChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeLevel = 'all';
                activeTime = 'all';
                activeSpecial = 'all';
            } else if (chip.dataset.level) {
                activeLevel = chip.dataset.level;
                chip.classList.toggle('active');
            } else if (chip.dataset.time) {
                activeTime = chip.dataset.time;
                chip.classList.toggle('active');
            } else if (chip.dataset.special) {
                activeSpecial = chip.dataset.special;
                chip.classList.toggle('active');
            }
            performSearch();
        });
    });

    // Action Buttons
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            renderTimetable();
            document.querySelector('.timetable-section').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Clear All with Toast Confirmation
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if (selectedCourses.size === 0 && customEvents.length === 0) {
                showToast('Schedule is already empty.', 'info');
                return;
            }

            if (confirm('Are you sure you want to clear all courses and activities?')) {
                selectedCourses.clear();
                customEvents = [];
                persistCurrentState();
                renderSelectedCourses();
                renderTimetable();
                showToast('Schedule cleared.', 'success');
            }
        });
    }

    // Mobile Day Tabs
    mobileDayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            applyMobileDayFilter(tab.dataset.day);
        });
    });

    // Modal close buttons
    if (closeCourseModalBtn) closeCourseModalBtn.onclick = () => courseModal.classList.add('hidden');
    if (modalCloseBtn) modalCloseBtn.onclick = () => courseModal.classList.add('hidden');
    if (courseModal) {
        courseModal.onclick = (e) => { if (e.target === courseModal) courseModal.classList.add('hidden'); };
    }

    if (closeEventModalBtn) closeEventModalBtn.onclick = () => customEventModal.classList.add('hidden');
    if (cancelEventBtn) cancelEventBtn.onclick = () => customEventModal.classList.add('hidden');
    if (customEventModal) {
        customEventModal.onclick = (e) => { if (e.target === customEventModal) customEventModal.classList.add('hidden'); };
    }

    if (closeResolverModalBtn) closeResolverModalBtn.onclick = () => resolverModal.classList.add('hidden');
    if (resolverModal) {
        resolverModal.onclick = (e) => { if (e.target === resolverModal) resolverModal.classList.add('hidden'); };
    }

    if (closeDrawerBtn) closeDrawerBtn.onclick = () => slotDrawer.classList.add('hidden');
    if (drawerOverlay) drawerOverlay.onclick = () => slotDrawer.classList.add('hidden');

    // --- Startup Execution ---
    initTheme();
    loadFromUrlParams();
});
