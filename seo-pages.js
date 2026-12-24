/* ==========================================================================
   SLOTSYNC — SUPPORTING SEO PAGES ENHANCEMENTS (CSP-SAFE)
   Preserves user theme preference & enhances static /courses filtering
   ========================================================================== */

(function () {
    const THEME_KEY = 'app_theme';
    const validThemes = ['dark', 'light', 'oled'];

    function applyTheme(theme) {
        const chosen = validThemes.includes(theme) ? theme : 'dark';
        document.body.setAttribute('data-theme', chosen);
        document.querySelectorAll('.theme-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.theme === chosen);
        });
    }

    let savedTheme = 'dark';
    try {
        savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    } catch (_) {
        savedTheme = 'dark';
    }
    applyTheme(savedTheme);

    document.querySelectorAll('.theme-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const next = btn.dataset.theme;
            applyTheme(next);
            try {
                localStorage.setItem(THEME_KEY, next);
            } catch (_) {
                /* ignore storage errors */
            }
        });
    });

    // Progressive enhancement for /courses catalogue search & filters
    const searchInput = document.getElementById('catalogue-search');
    const deptSelect = document.getElementById('catalogue-dept');
    const semTabs = document.querySelectorAll('.catalogue-tab');
    const semSections = document.querySelectorAll('[data-sem-section]');
    const countLabel = document.getElementById('catalogue-visible-count');

    if (!searchInput || !semSections.length) return;

    let activeSem = 'sem2';

    function updateFilter() {
        const query = searchInput.value.trim().toLowerCase();
        const dept = deptSelect ? deptSelect.value : 'all';
        let visibleTotal = 0;

        semSections.forEach((section) => {
            const semId = section.dataset.semSection;
            const isActive = activeSem === 'all' || semId === activeSem;
            section.classList.toggle('hidden-section', !isActive);

            const rows = section.querySelectorAll('tbody tr');
            let sectionVisible = 0;
            rows.forEach((row) => {
                const rowDept = row.dataset.dept || '';
                const text = row.dataset.search || '';
                const matchesDept = dept === 'all' || rowDept === dept;
                const matchesQuery = !query || text.includes(query);
                const show = matchesDept && matchesQuery;
                row.classList.toggle('hidden-row', !show);
                if (show) sectionVisible += 1;
            });

            const badge = section.querySelector('.sem-visible-count');
            if (badge) {
                badge.textContent = `${sectionVisible} course${sectionVisible === 1 ? '' : 's'}`;
            }
            if (isActive) visibleTotal += sectionVisible;
        });

        if (countLabel) {
            countLabel.textContent = `Showing ${visibleTotal} course${visibleTotal === 1 ? '' : 's'}`;
        }
    }

    semTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activeSem = tab.dataset.semTab;
            semTabs.forEach((t) => {
                const isSelected = t === tab;
                t.classList.toggle('active', isSelected);
                t.setAttribute('aria-pressed', String(isSelected));
            });
            updateFilter();
        });
    });

    searchInput.addEventListener('input', updateFilter);
    if (deptSelect) deptSelect.addEventListener('change', updateFilter);

    updateFilter();
})();
