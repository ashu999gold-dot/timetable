/**
 * SlotSync • IIT Gandhinagar Timetable Generator
 * Full Application Controller with Ultra-Premium Glassmorphism & Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Lenis Buttery-Smooth Inertial Scrolling ---
    let lenis = null;
    if (typeof Lenis !== 'undefined') {
        try {
            lenis = new Lenis({
                duration: 1.25,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                orientation: 'vertical',
                gestureOrientation: 'vertical',
                smoothWheel: true,
                wheelMultiplier: 1.1,
                touchMultiplier: 1.5,
                infinite: false
            });
            window.lenis = lenis;

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        } catch (e) {
            console.warn('Lenis init skipped', e);
        }
    }

    // --- Frosted Jewel-Tone Palettes for Courses (Linear / Raycast Style) ---
    const COURSE_PALETTES = [
        {
            bg: 'linear-gradient(135deg, rgba(37, 99, 235, 0.22), rgba(30, 58, 138, 0.28))',
            border: 'rgba(96, 165, 250, 0.35)',
            text: '#eff6ff',
            accent: '#60a5fa'
        },
        {
            bg: 'linear-gradient(135deg, rgba(5, 150, 105, 0.22), rgba(6, 78, 59, 0.28))',
            border: 'rgba(52, 211, 153, 0.35)',
            text: '#ecfdf5',
            accent: '#34d399'
        },
        {
            bg: 'linear-gradient(135deg, rgba(147, 51, 234, 0.22), rgba(88, 28, 135, 0.28))',
            border: 'rgba(192, 132, 252, 0.35)',
            text: '#faf5ff',
            accent: '#c084fc'
        },
        {
            bg: 'linear-gradient(135deg, rgba(217, 119, 6, 0.22), rgba(120, 53, 15, 0.28))',
            border: 'rgba(251, 191, 36, 0.35)',
            text: '#fffbeb',
            accent: '#fbbf24'
        },
        {
            bg: 'linear-gradient(135deg, rgba(225, 29, 72, 0.22), rgba(136, 19, 55, 0.28))',
            border: 'rgba(251, 113, 133, 0.35)',
            text: '#fff1f2',
            accent: '#fb7185'
        },
        {
            bg: 'linear-gradient(135deg, rgba(13, 148, 136, 0.22), rgba(19, 78, 74, 0.28))',
            border: 'rgba(45, 212, 191, 0.35)',
            text: '#f0fdfa',
            accent: '#2dd4bf'
        },
        {
            bg: 'linear-gradient(135deg, rgba(79, 70, 229, 0.22), rgba(49, 46, 129, 0.28))',
            border: 'rgba(129, 140, 248, 0.35)',
            text: '#eef2ff',
            accent: '#818cf8'
        },
        {
            bg: 'linear-gradient(135deg, rgba(2, 132, 199, 0.22), rgba(12, 74, 110, 0.28))',
            border: 'rgba(56, 189, 248, 0.35)',
            text: '#f0f9ff',
            accent: '#38bdf8'
        }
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

    // --- State ---
    let currentSemId = (typeof DEFAULT_SEMESTER_ID !== 'undefined') ? DEFAULT_SEMESTER_ID : 'sem2';
    let availableCourses = [];
    const selectedCourses = new Map(); // code -> courseObject
    let customEvents = [];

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

    // Drafts Manager
    const draftsModal = document.getElementById('drafts-modal');
    const closeDraftsModalBtn = document.getElementById('close-drafts-modal');
    const closeDraftsBtn = document.getElementById('close-drafts-btn');
    const draftsList = document.getElementById('drafts-list');
    const draftNameInput = document.getElementById('draft-name-input');
    const saveCurrentDraftBtn = document.getElementById('save-current-draft-btn');
    const openDraftsBtn = document.getElementById('open-drafts-btn');

    let activeModalCourse = null;
    let activeSlotExplorerData = null;

    // --- Security & Storage Helpers ---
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

    // --- Toast Notification System ---
    function showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = { info: '✦', success: '✓', warning: '!', error: '✕' };
        toast.innerHTML = `<span style="font-weight:700;color:var(--accent);">${icons[type] || '✦'}</span><span>${escapeHtml(message)}</span>`;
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
                showToast(`Switched to ${theme === 'dark' ? 'Obsidian Glass' : theme === 'light' ? 'Frost Light' : 'OLED Pure Black'}`, 'info', 1800);
            });
        });
    }

    function setTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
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

                const savedCoursesKey = `saved_schedule_${semId}`;
                const savedEventsKey = `saved_events_${semId}`;

                try {
                    const savedCourses = localStorage.getItem(savedCoursesKey);
                    if (savedCourses) {
                        const parsed = JSON.parse(savedCourses);
                        parsed.forEach(c => {
                            const full = availableCourses.find(ac => ac.code === c.code) || c;
                            selectedCourses.set(full.code, { ...full, palette: c.palette || getNextPalette() });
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
        persistCurrentState();
        initSemester(newSemId);
        showToast(`Loaded ${SEMESTER_DATA[newSemId]?.label || newSemId}`, 'success', 2200);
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
            <span class="credit-counter"><strong>${metrics.totalCredits.toFixed(1)}</strong> Credits</span>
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
        }, 80);
    }

    function renderDropdown(courses) {
        searchResults.innerHTML = '';
        if (courses.length === 0) {
            searchResults.innerHTML = `<div class="empty-state">No matching courses found in ${escapeHtml(SEMESTER_DATA[currentSemId]?.label || 'semester')}</div>`;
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
                        <span class="dd-code">${escapeHtml(c.code)}</span>
                        <span class="dd-ltpc">${escapeHtml(c.ltpc || (c.credits + ' Cr'))}</span>
                    </div>
                    <div class="dd-name">${escapeHtml(c.name)}</div>
                    <div class="dd-meta">👨‍🏫 ${escapeHtml(c.instructor || 'TBA')}</div>
                </div>
                <div class="dd-right">
                    <span class="dd-slots-preview">Slots: ${escapeHtml(slotPreview)}</span>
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
                    showToast(`${c.code} is already in your schedule`, 'info', 1800);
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

        const palette = getNextPalette();
        selectedCourses.set(course.code, { ...course, palette });

        persistCurrentState();
        renderSelectedCourses();
        renderTimetable();
        showToast(`Added ${course.code}`, 'success', 1800);
    }

    function removeCourse(code) {
        if (selectedCourses.has(code)) {
            selectedCourses.delete(code);
            persistCurrentState();
            renderSelectedCourses();
            renderTimetable();
            showToast(`Removed ${code}`, 'info', 1600);
        }
    }

    function renderSelectedCourses() {
        selectedList.innerHTML = '';

        if (selectedCourses.size === 0 && customEvents.length === 0) {
            selectedList.innerHTML = `<p class="empty-state">No courses selected yet. Use the search box above or browse by department.</p>`;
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
                <button class="remove-btn" title="Remove Course">×</button>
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
                    🚨 <strong>${escapeHtml(c.course1)}</strong> overlaps with <strong>${escapeHtml(c.course2)}</strong> on <strong>${escapeHtml(c.day)}</strong> (${escapeHtml(c.time1)})
                </div>
                <button class="conflict-resolve-btn" data-c1="${escapeHtml(c.course1)}" data-c2="${escapeHtml(c.course2)}">⚡ Resolve</button>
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
            div.innerHTML = `<h4 style="font-size:0.95rem;margin-bottom:6px;">Options for ${escapeHtml(code)}</h4>`;

            if (res.sections.length > 0) {
                const secGroup = document.createElement('div');
                secGroup.innerHTML = `<p style="font-size:0.78rem;color:var(--text-secondary);margin:6px 0;">Clash-Free Alternate Sections:</p>`;
                res.sections.forEach(s => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${escapeHtml(s.code)}</strong> (${escapeHtml(s.name)})
                            <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(s.slots.map(sl => sl.day + ' ' + sl.start).join(', '))}</div>
                        </div>
                        <button class="glass-button primary" style="padding:4px 10px;font-size:0.75rem;">Swap Section</button>
                    `;
                    row.querySelector('button').onclick = () => {
                        selectedCourses.delete(code);
                        selectedCourses.set(s.code, { ...s, palette: getNextPalette() });
                        persistCurrentState();
                        renderSelectedCourses();
                        renderTimetable();
                        resolverModal.classList.add('hidden');
                        showToast(`Swapped to ${s.code}! Conflict resolved.`, 'success');
                    };
                    secGroup.appendChild(row);
                });
                div.appendChild(secGroup);
            }

            if (res.alternatives.length > 0) {
                const altGroup = document.createElement('div');
                altGroup.innerHTML = `<p style="font-size:0.78rem;color:var(--text-secondary);margin:6px 0;">Clash-Free Electives in ${escapeHtml(selectedCourses.get(code)?.dept || 'Department')}:</p>`;
                res.alternatives.forEach(alt => {
                    const row = document.createElement('div');
                    row.className = 'slot-course-item';
                    row.style.marginBottom = '6px';
                    row.innerHTML = `
                        <div>
                            <strong>${escapeHtml(alt.code)}</strong>: ${escapeHtml(alt.name)} (${escapeHtml(alt.credits)} Cr)
                            <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(alt.slots.map(sl => sl.day + ' ' + sl.start).join(', '))}</div>
                        </div>
                        <button class="glass-button secondary" style="padding:4px 10px;font-size:0.75rem;">Swap Course</button>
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
            removeBtn.className = 'glass-button danger';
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

    // --- Timetable Grid Construction & Rendering ---
    function initGridSkeleton() {
        timetableGrid.innerHTML = '';

        const hasEvening = Array.from(selectedCourses.values()).some(c =>
            c.slots.some(s => s.start >= '18:00')
        ) || customEvents.some(e => e.start >= '18:00');

        const hasEarly = customEvents.some(e => e.start < '08:30');
        const EARLY_SLOT = { label: '07:00 – 08:15', start: '07:00', end: '08:15', isEarly: true };

        let activeTimeSlots = [...STANDARD_TIME_SLOTS];
        if (hasEarly) activeTimeSlots = [EARLY_SLOT, ...activeTimeSlots];
        if (hasEvening) activeTimeSlots = [...activeTimeSlots, EVENING_SLOT];

        // Header Corner
        const corner = document.createElement('div');
        corner.className = 'grid-header corner';
        corner.textContent = 'IST (UTC+5:30)';
        timetableGrid.appendChild(corner);

        // Header Days
        DAYS.forEach(day => {
            const h = document.createElement('div');
            h.className = 'grid-header';
            h.dataset.day = day;
            h.textContent = day.toUpperCase();
            timetableGrid.appendChild(h);
        });

        // Rows
        activeTimeSlots.forEach((slot, rowIndex) => {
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

                    const slotCode = getStandardSlotCode(day, slot.start);
                    if (slotCode) cell.dataset.slotCode = slotCode;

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

        const conflicts = AIUtils.detectConflicts(selectedCourses, customEvents);
        const clashingCodes = new Set();
        conflicts.forEach(c => {
            clashingCodes.add(c.course1);
            clashingCodes.add(c.course2);
        });

        const gridItemsByCell = {};

        selectedCourses.forEach(c => {
            c.slots.forEach(s => {
                const cell = findBestGridCell(s.day, s.start);
                if (!cell) return;
                const key = `${cell.dataset.day}-${cell.dataset.start}`;
                if (!gridItemsByCell[key]) gridItemsByCell[key] = [];

                // Check if this specific session has an active overlap
                const slotHasConflict = conflicts.some(conf =>
                    (conf.course1 === c.code && conf.day === s.day && conf.slot1?.start === s.start) ||
                    (conf.course2 === c.code && conf.day === s.day && conf.slot2?.start === s.start)
                );

                gridItemsByCell[key].push({
                    item: c,
                    slot: s,
                    isCustom: false,
                    hasClash: slotHasConflict
                });
            });
        });

        customEvents.forEach(evt => {
            evt.days.forEach(day => {
                const cell = findBestGridCell(day, evt.start);
                if (!cell) return;
                const key = `${cell.dataset.day}-${cell.dataset.start}`;
                if (!gridItemsByCell[key]) gridItemsByCell[key] = [];

                const evtHasConflict = conflicts.some(conf =>
                    (conf.course1 === evt.title && conf.day === day) ||
                    (conf.course2 === evt.title && conf.day === day)
                );

                gridItemsByCell[key].push({
                    item: evt,
                    slot: { start: evt.start, end: evt.end, venue: 'Personal' },
                    isCustom: true,
                    hasClash: evtHasConflict
                });
            });
        });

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

        applyMobileDayFilter(activeMobileDay);
    }

    function findBestGridCell(day, time) {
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

        if (isCustom) {
            const baseColor = sanitizeColor(item.color);
            const bgGrad = baseColor.includes('rgba') 
                ? `linear-gradient(135deg, ${baseColor.replace('0.85', '0.24')}, ${baseColor.replace('0.85', '0.34')})`
                : 'linear-gradient(135deg, rgba(99, 102, 241, 0.22), rgba(67, 56, 202, 0.28))';
            card.style.background = bgGrad;
            card.style.borderColor = baseColor.includes('rgba') ? baseColor.replace('0.85', '0.55') : baseColor;
            card.style.color = '#ffffff';
        } else {
            const p = item.palette || getNextPalette();
            card.style.background = p.bg;
            card.style.borderColor = p.border;
            card.style.color = p.text;
        }

        if (totalCount > 1) {
            const widthPct = 100 / totalCount;
            const leftPct = widthPct * index;
            card.style.width = `calc(${widthPct}% - 4px)`;
            card.style.left = `calc(${leftPct}% + 2px)`;
        } else {
            card.style.width = 'calc(100% - 4px)';
            card.style.left = '2px';
        }

        // Micro-delay stagger animation
        card.style.animationDelay = `${(index * 0.04)}s`;

        const typeBadge = isCustom
            ? '<span class="card-badge" style="background:rgba(99,102,241,0.4);">EVENT</span>'
            : (hasClash ? '<span class="clash-badge">⚠️ CLASH</span>'
               : (slot.type === 'lab' ? '<span class="card-badge" style="background:rgba(217,119,6,0.4);color:#fef3c7;">LAB</span>'
               : slot.type === 'tutorial' ? '<span class="card-badge" style="background:rgba(5,150,105,0.4);color:#d1fae5;">TUT</span>' : ''));

        card.innerHTML = `
            <div class="card-top">
                <span class="card-code">${escapeHtml(item.code || item.title)}</span>
                ${typeBadge}
            </div>
            <div class="card-title">${escapeHtml(item.name || '')}</div>
            <div class="card-bottom">
                <span class="card-venue" title="${escapeHtml(slot.venue || 'TBA')}">📍 ${escapeHtml(slot.venue || 'TBA')}</span>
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

    // --- Mobile Day Filtering ---
    function applyMobileDayFilter(day) {
        activeMobileDay = day;

        mobileDayTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.day === day);
        });

        document.querySelectorAll('.grid-header, .grid-cell').forEach(el => el.classList.remove('active-day-col'));

        if (day === 'all') {
            timetableGrid.classList.remove('single-day-mode');
        } else {
            timetableGrid.classList.add('single-day-mode');
            document.querySelectorAll(`.grid-header[data-day="${day}"], .grid-cell[data-day="${day}"]`).forEach(el => {
                el.classList.add('active-day-col');
            });
        }
    }

    // --- Interactive Slot Explorer ---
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
                    <strong>${escapeHtml(c.code)}</strong> (${escapeHtml(c.credits)} Cr)
                    <div style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(c.name)}</div>
                    <div style="font-size:0.72rem;color:var(--text-muted);">👨‍🏫 ${escapeHtml(c.instructor || 'TBA')} • 📍 ${escapeHtml(c.slots.find(s => s.day === day)?.venue || 'TBA')}</div>
                </div>
                <button class="glass-button primary" style="padding:5px 11px;font-size:0.75rem;">+ Add</button>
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
                <td style="padding:5px 8px;font-weight:600;">${escapeHtml(s.day)}</td>
                <td style="padding:5px 8px;font-family:'JetBrains Mono',monospace;">${escapeHtml(s.start)} – ${escapeHtml(s.end)}</td>
                <td style="padding:5px 8px;"><span class="card-badge">${escapeHtml((s.type || 'Lecture').toUpperCase())}</span></td>
                <td style="padding:5px 8px;">${escapeHtml(s.venue || 'TBA')}</td>
            </tr>
        `).join('');

        const safeCoursePlanUrl = getSafeHttpUrl(c.course_plan);
        const coursePlanHtml = c.course_plan
            ? (safeCoursePlanUrl
                ? `<div class="meta-row"><span class="label">Course Plan</span><span class="val"><a href="${escapeHtml(safeCoursePlanUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">View Syllabus ↗</a></span></div>`
                : `<div class="meta-row"><span class="label">Course Plan</span><span class="val">${escapeHtml(c.course_plan)}</span></div>`)
            : '';

        body.innerHTML = `
            <div class="meta-row"><span class="label">Structure (L-T-P-C)</span><span class="val">${escapeHtml(c.ltpc || '-')} (${escapeHtml(c.credits)} Credits)</span></div>
            <div class="meta-row"><span class="label">Instructor & Tutors</span><span class="val">${escapeHtml(c.instructor || 'TBA')}</span></div>
            <div class="meta-row"><span class="label">Level</span><span class="val">${escapeHtml(c.level)}</span></div>
            ${c.prereq ? `<div class="meta-row"><span class="label">Prerequisites</span><span class="val">${escapeHtml(c.prereq)}</span></div>` : ''}
            ${c.minor ? `<div class="meta-row"><span class="label">Minor Eligibility</span><span class="val">${escapeHtml(c.minor)}</span></div>` : ''}
            ${c.hss_bs ? `<div class="meta-row"><span class="label">Elective Classification</span><span class="val">${escapeHtml(c.hss_bs)}</span></div>` : ''}
            ${c.remarks ? `<div class="meta-row"><span class="label">Remarks</span><span class="val">${escapeHtml(c.remarks)}</span></div>` : ''}
            ${coursePlanHtml}

            <div style="margin-top:10px;">
                <span class="label" style="display:block;margin-bottom:6px;">Scheduled Sessions:</span>
                <table style="width:100%;border-collapse:collapse;font-size:0.78rem;background:rgba(0,0,0,0.25);border-radius:8px;overflow:hidden;">
                    <thead>
                        <tr style="background:rgba(255,255,255,0.05);text-align:left;">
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
            const color = colorEl ? colorEl.value : 'rgba(162, 155, 254, 0.85)';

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

    // --- Academic Insights Panel ---
    if (optimizeBtn) {
        optimizeBtn.addEventListener('click', () => {
            renderAcademicInsights();
            aiInsightsPanel.classList.toggle('hidden');
            if (!aiInsightsPanel.classList.contains('hidden')) {
                if (window.lenis) {
                    window.lenis.scrollTo(aiInsightsPanel, { offset: -24, duration: 1.2 });
                } else {
                    aiInsightsPanel.scrollIntoView({ behavior: 'smooth' });
                }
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
            insightsContent.innerHTML = `<p class="empty-state">${escapeHtml(analysis.message)}</p>`;
            return;
        }

        const { metrics, studyBlocks, fatigueAlerts, freeWindows } = analysis;

        const dayEntries = Object.entries(metrics.dayWorkload);
        const maxDayHrs = Math.max(...dayEntries.map(([_, d]) => d.hours), 1);
        const barsHtml = dayEntries.map(([day, data]) => {
            const pct = Math.round((data.hours / maxDayHrs) * 100);
            const barColor = data.hours === 0 ? 'rgba(255,255,255,0.1)' : data.hours <= 3 ? '#10b981' : data.hours <= 5 ? '#3b82f6' : '#ef4444';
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
                    <h4>Credit Registration</h4>
                    <div class="insight-big-val">${metrics.totalCredits.toFixed(1)} <span style="font-size:0.9rem;color:var(--text-muted);">Credits</span></div>
                    <div class="insight-sub-val">${escapeHtml(metrics.loadAdvice)}</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Weekly Contact Hours</h4>
                    <div class="insight-big-val">${escapeHtml(metrics.weeklyContactHours)} <span style="font-size:0.9rem;color:var(--text-muted);">Hrs/Week</span></div>
                    <div class="insight-sub-val">Lectures: ${escapeHtml(metrics.totalLectureHrs)}h • Tutorials: ${escapeHtml(metrics.totalTutorialHrs)}h • Labs: ${escapeHtml(metrics.totalLabHrs)}h</div>
                </div>

                <div class="insight-metric-card">
                    <h4>Free Windows</h4>
                    <div class="insight-big-val">${freeWindows.length} <span style="font-size:0.9rem;color:var(--text-muted);">Half-Days</span></div>
                    <div class="insight-sub-val">${escapeHtml(freeWindows.map(f => f.day + ' (' + f.period + ')').join(', ')) || 'No completely free half-days'}</div>
                </div>

                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>Daily Classroom Distribution</h4>
                    <div class="day-chart">${barsHtml}</div>
                </div>

                ${studyBlocks.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;">
                    <h4>📖 Deep Work & Focus Windows</h4>
                    <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
                        ${studyBlocks.slice(0, 5).map(b => `
                            <div style="background:rgba(0,0,0,0.25);padding:9px 12px;border-radius:8px;font-size:0.82rem;">
                                <strong>${escapeHtml(b.day)} @ ${escapeHtml(b.start)} – ${escapeHtml(b.end)} (${escapeHtml(b.durationStr)})</strong>
                                <span style="display:block;color:var(--text-secondary);margin-top:2px;">${escapeHtml(b.note)} (Between ${escapeHtml(b.afterCourse)} and ${escapeHtml(b.beforeCourse)})</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                ${fatigueAlerts.length > 0 ? `
                <div class="insight-metric-card" style="grid-column: 1 / -1;border-color:rgba(239,68,68,0.35);">
                    <h4 style="color:#f87171;">⚠️ Back-to-Back Class Fatigue</h4>
                    <ul style="padding-left:18px;font-size:0.82rem;color:var(--text-secondary);margin-top:6px;">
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
            if (action === 'save-draft') openDraftsModal();
            if (action === 'view-drafts') openDraftsModal();
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.add('hidden');
        }
        if (!e.target.closest('.export-controls') && exportMenu) {
            exportMenu.classList.add('hidden');
        }
    });

    function exportImage(format) {
        if (selectedCourses.size === 0 && customEvents.length === 0) {
            showToast('Add some courses before exporting.', 'warning');
            return;
        }

        const brandingBar = document.getElementById('export-branding-bar');
        if (brandingBar) brandingBar.classList.remove('hidden');

        showToast('Rendering high-resolution schedule...', 'info', 2000);

        const origBg = captureArea.style.background;
        const origWidth = captureArea.style.width;

        if (format === 'desktop') {
            captureArea.style.width = '1280px';
            captureArea.style.background = '#090a0f';
        } else if (format === 'mobile') {
            captureArea.style.width = '720px';
            captureArea.style.background = '#090a0f';
        } else if (format === 'paper') {
            captureArea.style.width = '1200px';
            captureArea.style.background = '#ffffff';
            captureArea.classList.add('export-paper-mode');
        }

        setTimeout(() => {
            html2canvas(captureArea, {
                scale: 2.5,
                backgroundColor: format === 'paper' ? '#ffffff' : '#090a0f',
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
                showToast('Image exported successfully!', 'success');
            }).catch(err => {
                console.error('Export error', err);
                captureArea.style.background = origBg;
                captureArea.style.width = origWidth;
                captureArea.classList.remove('export-paper-mode');
                if (brandingBar) brandingBar.classList.add('hidden');
                showToast('Export failed. Try Ctrl+P print.', 'error');
            });
        }, 300);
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

                icsRows.push("BEGIN:VALARM");
                icsRows.push("ACTION:DISPLAY");
                icsRows.push("DESCRIPTION:Class in 10 minutes");
                icsRows.push("TRIGGER:-PT10M");
                icsRows.push("END:VALARM");

                icsRows.push("END:VEVENT");
            });
        });

        customEvents.forEach((evt) => {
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

        const blob = new Blob([icsRows.join("\r\n")], { type: 'text/calendar;charset=utf-8' });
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
                <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Scan with your camera to open this schedule on mobile</p>
                <div id="qrcode-box" style="margin:16px auto;display:inline-block;background:white;padding:12px;border-radius:12px;"></div>
                <div><button class="glass-button primary" id="close-qr-btn">Done</button></div>
            </div>
        `;
        document.body.appendChild(modal);

        if (typeof QRCode !== 'undefined') {
            new QRCode(document.getElementById('qrcode-box'), {
                text: url.href,
                width: 190,
                height: 190
            });
        }

        modal.querySelector('#close-qr-btn').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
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
            draftsList.innerHTML = '<div class="empty-drafts-notice">No saved schedule drafts yet. Save your current plan below to preserve multiple versions.</div>';
            return;
        }

        drafts.slice().reverse().forEach((d, revIdx) => {
            const actualIdx = drafts.length - 1 - revIdx;
            const card = document.createElement('div');
            card.className = 'draft-card';

            const courseCount = Array.isArray(d.courses) ? d.courses.length : 0;
            const eventCount = Array.isArray(d.events) ? d.events.length : 0;
            const dateStr = d.date ? new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Saved';
            const semClass = d.sem === 'sem2' ? 'sem2' : 'sem1';
            const semLabel = semClass === 'sem2' ? 'Semester 2' : 'Semester 1';

            card.innerHTML = `
                <div class="draft-info">
                    <div class="draft-title-row">
                        <span class="draft-name">${escapeHtml(d.name || 'Untitled Draft')}</span>
                        <span class="draft-sem-badge ${semClass}">${semLabel}</span>
                    </div>
                    <div class="draft-meta">
                        <span>📚 ${courseCount} courses</span>
                        <span>⚡ ${eventCount} activities</span>
                        <span>📅 ${escapeHtml(dateStr)}</span>
                    </div>
                </div>
                <div class="draft-actions">
                    <button class="glass-button primary btn-sm load-draft-btn" data-index="${actualIdx}">Load Plan</button>
                    <button class="glass-button secondary btn-sm delete-draft-btn" data-index="${actualIdx}" title="Delete draft">🗑️</button>
                </div>
            `;
            draftsList.appendChild(card);
        });

        draftsList.querySelectorAll('.load-draft-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                loadDraftByIndex(idx);
            });
        });

        draftsList.querySelectorAll('.delete-draft-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                deleteDraftByIndex(idx);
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
        showToast(`Draft "${name}" saved!`, 'success');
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
        showToast(`Loaded draft "${d.name || 'Untitled Draft'}"!`, 'success');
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
            showToast(`Deleted draft "${removed[0]?.name || ''}"`, 'info');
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

    // --- Keyboard Shortcut (Cmd/Ctrl + K or / to search) ---
    document.addEventListener('keydown', (e) => {
        if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        } else if (e.key === 'Escape') {
            searchResults.classList.add('hidden');
            if (courseModal) courseModal.classList.add('hidden');
            if (customEventModal) customEventModal.classList.add('hidden');
            if (resolverModal) resolverModal.classList.add('hidden');
            if (slotDrawer) slotDrawer.classList.add('hidden');
            if (draftsModal) draftsModal.classList.add('hidden');
        }
    });

    // --- Wire All DOM Event Handlers ---
    semButtons.forEach(btn => btn.addEventListener('click', () => switchSemester(btn.dataset.sem)));
    if (quickPrintBtn) quickPrintBtn.addEventListener('click', () => window.print());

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

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            renderTimetable();
            const target = document.querySelector('.timetable-section');
            if (target) {
                if (window.lenis) {
                    window.lenis.scrollTo(target, { offset: -20, duration: 1.2 });
                } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    }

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

    if (closeDrawerBtn) closeDrawerBtn.onclick = () => slotDrawer.classList.add('hidden');
    if (drawerOverlay) drawerOverlay.onclick = () => slotDrawer.classList.add('hidden');

    if (openDraftsBtn) openDraftsBtn.addEventListener('click', openDraftsModal);
    if (closeDraftsModalBtn) closeDraftsModalBtn.onclick = closeDraftsModal;
    if (closeDraftsBtn) closeDraftsBtn.onclick = closeDraftsModal;
    if (draftsModal) draftsModal.onclick = (e) => { if (e.target === draftsModal) closeDraftsModal(); };
    if (saveCurrentDraftBtn) {
        saveCurrentDraftBtn.addEventListener('click', () => {
            const name = draftNameInput ? draftNameInput.value : '';
            saveDraftWithName(name);
        });
    }

    // Startup
    initTheme();
    loadFromUrlParams();
});
