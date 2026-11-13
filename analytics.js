/**
 * Real Workload & Academic Analytics for IITGN Timetable Generator
 * 100% Authentic calculations based on official credits, contact hours, and disciplines
 */

const Analytics = {
    /**
     * Generate complete analytics for the schedule
     */
    generate(selectedCourses, customEvents = []) {
        const metrics = AIUtils.calculateAcademicMetrics(selectedCourses, customEvents);
        if (metrics.courseCount === 0) {
            return {
                hasData: false
            };
        }

        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const dayDistribution = days.map(d => {
            const data = metrics.dayWorkload[d];
            return {
                day: d,
                hours: data.hours,
                classes: data.classes,
                slots: data.slots
            };
        });

        const maxHours = Math.max(...dayDistribution.map(d => d.hours), 1);
        dayDistribution.forEach(d => {
            d.percentage = Math.round((d.hours / maxHours) * 100);
            if (d.hours === 0) {
                d.color = 'rgba(255, 255, 255, 0.15)';
                d.label = 'Free';
            } else if (d.hours <= 3) {
                d.color = '#06d6a0'; // light/good
                d.label = 'Light';
            } else if (d.hours <= 5) {
                d.color = '#4facfe'; // moderate
                d.label = 'Moderate';
            } else {
                d.color = '#ff6b6b'; // heavy
                d.label = 'Heavy';
            }
        });

        // LTP breakdown
        const totalLTP = metrics.totalLectureHrs + metrics.totalTutorialHrs + metrics.totalLabHrs;

        return {
            hasData: true,
            metrics,
            dayDistribution,
            deptBreakdown: metrics.deptBreakdown,
            ltpBreakdown: {
                lecture: metrics.totalLectureHrs,
                tutorial: metrics.totalTutorialHrs,
                lab: metrics.totalLabHrs,
                total: totalLTP
            }
        };
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Analytics;
}
