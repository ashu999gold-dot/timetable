/**
 * AI & Academic Utilities Module for IITGN Timetable Generator
 * 100% Authentic calculations based on real IITGN academic structures & credit guidelines
 */

const AIUtils = {
    /**
     * Compare two time strings in HH:MM format
     * @returns {number} Negative if t1 < t2, 0 if equal, positive if t1 > t2
     */
    compareTime(t1, t2) {
        if (!t1 || !t2) return 0;
        const [h1, m1] = t1.split(':').map(Number);
        const [h2, m2] = t2.split(':').map(Number);
        return (h1 * 60 + m1) - (h2 * 60 + m2);
    },

    /**
     * Calculate duration between two times in minutes
     */
    getDuration(start, end) {
        if (!start || !end) return 0;
        const [h1, m1] = start.split(':').map(Number);
        const [h2, m2] = end.split(':').map(Number);
        return (h2 * 60 + m2) - (h1 * 60 + m1);
    },

    /**
     * Format minutes to human readable duration (e.g., "2h 30m" or "45m")
     */
    formatDuration(minutes) {
        if (minutes <= 0) return '0m';
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours === 0) return `${mins}m`;
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}m`;
    },

    /**
     * Add minutes to a time string (HH:MM)
     */
    addMinutes(time, minutes) {
        const [h, m] = time.split(':').map(Number);
        const totalMinutes = h * 60 + m + minutes;
        const newHours = Math.floor(totalMinutes / 60) % 24;
        const newMins = totalMinutes % 60;
        return `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}`;
    },

    /**
     * Check if two time ranges overlap
     */
    timesOverlap(start1, end1, start2, end2) {
        return this.compareTime(start1, end2) < 0 && this.compareTime(start2, end1) < 0;
    },

    /**
     * Detect conflicts between all courses and custom events
     * @param {Map|Array} selectedCourses Map or Array of selected courses
     * @param {Array} customEvents Array of custom user events
     * @returns {Array} Array of conflict details
     */
    detectConflicts(selectedCourses, customEvents = []) {
        const conflicts = [];
        const courseArray = selectedCourses instanceof Map ? Array.from(selectedCourses.values()) : (selectedCourses || []);

        // 1. Check Course vs Course conflicts
        for (let i = 0; i < courseArray.length; i++) {
            for (let j = i + 1; j < courseArray.length; j++) {
                const c1 = courseArray[i];
                const c2 = courseArray[j];

                c1.slots.forEach(slot1 => {
                    c2.slots.forEach(slot2 => {
                        if (slot1.day === slot2.day && this.timesOverlap(slot1.start, slot1.end, slot2.start, slot2.end)) {
                            conflicts.push({
                                type: 'course-course',
                                course1: c1.code,
                                name1: c1.name,
                                course2: c2.code,
                                name2: c2.name,
                                day: slot1.day,
                                time1: `${slot1.start} – ${slot1.end}`,
                                time2: `${slot2.start} – ${slot2.end}`,
                                slot1,
                                slot2
                            });
                        }
                    });
                });
            }
        }

        // 2. Check Course vs Custom Event conflicts
        if (Array.isArray(customEvents)) {
            courseArray.forEach(course => {
                course.slots.forEach(slot => {
                    customEvents.forEach(evt => {
                        if (evt.days && evt.days.includes(slot.day)) {
                            if (this.timesOverlap(slot.start, slot.end, evt.start, evt.end)) {
                                conflicts.push({
                                    type: 'course-custom',
                                    course1: course.code,
                                    name1: course.name,
                                    course2: evt.title,
                                    name2: 'Custom Event',
                                    day: slot.day,
                                    time1: `${slot.start} – ${slot.end}`,
                                    time2: `${evt.start} – ${evt.end}`,
                                    slot1: slot,
                                    slot2: evt
                                });
                            }
                        }
                    });
                });
            });
        }

        return conflicts;
    },

    /**
     * Find alternative sections or courses that resolve a clash
     * @param {string} clashingCode Course code to resolve
     * @param {Array} allCourses Available courses in current semester
     * @param {Map} selectedCourses Currently selected courses
     * @returns {Object} Alternative section options and alternative discipline electives
     */
    findConflictResolutions(clashingCode, allCourses, selectedCourses) {
        const currentCourse = selectedCourses.get(clashingCode);
        if (!currentCourse) return { sections: [], alternatives: [] };

        const baseCodeMatch = clashingCode.match(/^([A-Za-z]+\s*\d+)/);
        const baseCode = baseCodeMatch ? baseCodeMatch[1].trim() : clashingCode;

        // 1. Check other sections of the same course (e.g. ES 101 (H) vs ES 101 (E))
        const otherSections = allCourses.filter(c => 
            c.code !== clashingCode &&
            c.code.startsWith(baseCode) &&
            c.slots && c.slots.length > 0
        );

        const viableSections = otherSections.filter(sec => {
            // Check if sec has any clash with remaining selected courses
            for (let [code, sel] of selectedCourses.entries()) {
                if (code === clashingCode) continue;
                for (let s1 of sec.slots) {
                    for (let s2 of sel.slots) {
                        if (s1.day === s2.day && this.timesOverlap(s1.start, s1.end, s2.start, s2.end)) {
                            return false; // has conflict
                        }
                    }
                }
            }
            return true;
        });

        // 2. Check other electives in same department at the same level
        const dept = currentCourse.dept;
        const level = currentCourse.level;
        const otherDeptElectives = allCourses.filter(c =>
            c.code !== clashingCode &&
            !c.code.startsWith(baseCode) &&
            !selectedCourses.has(c.code) &&
            c.dept === dept &&
            c.level === level &&
            c.slots && c.slots.length > 0
        ).slice(0, 5);

        const viableElectives = otherDeptElectives.filter(el => {
            for (let [code, sel] of selectedCourses.entries()) {
                if (code === clashingCode) continue;
                for (let s1 of el.slots) {
                    for (let s2 of sel.slots) {
                        if (s1.day === s2.day && this.timesOverlap(s1.start, s1.end, s2.start, s2.end)) {
                            return false;
                        }
                    }
                }
            }
            return true;
        });

        return {
            sections: viableSections,
            alternatives: viableElectives
        };
    },

    /**
     * Find all courses that fit cleanly into an empty slot
     * @param {string} day Day of week
     * @param {string} start Start time
     * @param {string} end End time
     * @param {Array} allCourses Semester courses
     * @param {Map} selectedCourses Currently selected courses
     */
    findCoursesForSlot(day, start, end, allCourses, selectedCourses) {
        return allCourses.filter(course => {
            if (selectedCourses.has(course.code)) return false;
            // Course must have a slot on this day during this time
            const hasSlot = course.slots.some(s => s.day === day && s.start === start);
            if (!hasSlot) return false;

            // And course must NOT clash with any already selected course
            for (let [code, sel] of selectedCourses.entries()) {
                for (let s1 of course.slots) {
                    for (let s2 of sel.slots) {
                        if (s1.day === s2.day && this.timesOverlap(s1.start, s1.end, s2.start, s2.end)) {
                            return false;
                        }
                    }
                }
            }
            return true;
        });
    },

    /**
     * Calculate comprehensive authentic academic workload
     */
    calculateAcademicMetrics(selectedCourses, customEvents = []) {
        const courses = selectedCourses instanceof Map ? Array.from(selectedCourses.values()) : (selectedCourses || []);
        
        let totalCredits = 0;
        let totalLectureHrs = 0;
        let totalTutorialHrs = 0;
        let totalLabHrs = 0;
        const deptBreakdown = {};

        courses.forEach(c => {
            const cred = Number(c.credits) || 0;
            totalCredits += cred;
            totalLectureHrs += Number(c.lecture_hrs) || 0;
            totalTutorialHrs += Number(c.tutorial_hrs) || 0;
            totalLabHrs += Number(c.lab_hrs) || 0;

            const dept = c.dept || 'OTHER';
            deptBreakdown[dept] = (deptBreakdown[dept] || 0) + cred;
        });

        // Day by day contact hours
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const dayWorkload = {};
        days.forEach(d => {
            dayWorkload[d] = {
                hours: 0,
                classes: 0,
                slots: []
            };
        });

        courses.forEach(c => {
            c.slots.forEach(s => {
                if (dayWorkload[s.day]) {
                    const durHours = this.getDuration(s.start, s.end) / 60;
                    dayWorkload[s.day].hours += durHours;
                    dayWorkload[s.day].classes += 1;
                    dayWorkload[s.day].slots.push({
                        code: c.code,
                        start: s.start,
                        end: s.end,
                        type: s.type || 'lecture',
                        venue: s.venue
                    });
                }
            });
        });

        // Sort slots per day chronologically
        days.forEach(d => {
            dayWorkload[d].slots.sort((a, b) => this.compareTime(a.start, b.start));
            dayWorkload[d].hours = Math.round(dayWorkload[d].hours * 10) / 10;
        });

        // Total weekly contact hours
        const weeklyContactHours = Object.values(dayWorkload).reduce((sum, d) => sum + d.hours, 0);

        // Academic load evaluation according to IITGN norms (12 min, 16-20 normal, 24 max)
        let loadStatus = 'Optimal';
        let loadBadgeClass = 'badge-success';
        let loadAdvice = 'Balanced semester load';

        if (totalCredits === 0) {
            loadStatus = 'Empty';
            loadBadgeClass = 'badge-neutral';
            loadAdvice = 'Add courses to build your semester schedule';
        } else if (totalCredits < 12) {
            loadStatus = 'Underload';
            loadBadgeClass = 'badge-warning';
            loadAdvice = 'Below typical IITGN minimum credit threshold (12 credits)';
        } else if (totalCredits <= 20) {
            loadStatus = 'Standard / Optimal';
            loadBadgeClass = 'badge-success';
            loadAdvice = 'Ideal course credit distribution for consistent academic success';
        } else if (totalCredits <= 24) {
            loadStatus = 'Heavy Load';
            loadBadgeClass = 'badge-warning';
            loadAdvice = 'High course load. Expect significant weekly project & study demands';
        } else {
            loadStatus = 'Credit Overload';
            loadBadgeClass = 'badge-danger';
            loadAdvice = 'Exceeds standard 24-credit ceiling. Requires special Senate / DUGC approval';
        }

        return {
            totalCredits,
            totalLectureHrs,
            totalTutorialHrs,
            totalLabHrs,
            weeklyContactHours: Math.round(weeklyContactHours * 10) / 10,
            loadStatus,
            loadBadgeClass,
            loadAdvice,
            deptBreakdown,
            dayWorkload,
            courseCount: courses.length
        };
    },

    /**
     * Find free windows/gaps between classes for focused study or breaks
     */
    findGaps(selectedCourses, days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']) {
        const courses = selectedCourses instanceof Map ? Array.from(selectedCourses.values()) : (selectedCourses || []);
        const allGaps = [];

        days.forEach(day => {
            // Collect all slots on this day
            const dayEvents = [];
            courses.forEach(c => {
                c.slots.forEach(s => {
                    if (s.day === day) {
                        dayEvents.push({
                            code: c.code,
                            start: s.start,
                            end: s.end
                        });
                    }
                });
            });

            if (dayEvents.length < 2) return;

            // Sort chronologically
            dayEvents.sort((a, b) => this.compareTime(a.start, b.start));

            for (let i = 0; i < dayEvents.length - 1; i++) {
                const currentEnd = dayEvents[i].end;
                const nextStart = dayEvents[i + 1].start;
                const gapMinutes = this.getDuration(currentEnd, nextStart);

                // If gap is between 15 mins and 4 hours
                if (gapMinutes >= 15 && gapMinutes <= 240) {
                    allGaps.push({
                        day,
                        start: currentEnd,
                        end: nextStart,
                        duration: gapMinutes,
                        afterCourse: dayEvents[i].code,
                        beforeCourse: dayEvents[i + 1].code
                    });
                }
            }
        });

        return allGaps;
    },

    /**
     * Fast fuzzy substring matching for course search
     */
    fuzzyMatch(text, query) {
        if (!text || !query) return false;
        text = text.toLowerCase();
        query = query.toLowerCase().trim();
        if (text.includes(query)) return true;

        // Split into words
        const queryWords = query.split(/\s+/);
        return queryWords.every(word => text.includes(word));
    },

    /**
     * Filter courses by time of day preference
     */
    filterByTimePreference(courses, pref) {
        if (!courses) return [];
        if (pref === 'all') return courses;

        return courses.filter(c => {
            if (!c.slots || c.slots.length === 0) return false;
            return c.slots.some(s => {
                const hour = parseInt(s.start.split(':')[0], 10);
                if (pref === 'morning') return hour < 12;
                if (pref === 'afternoon') return hour >= 12 && hour < 17;
                if (pref === 'evening') return hour >= 17;
                return true;
            });
        });
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIUtils;
}
