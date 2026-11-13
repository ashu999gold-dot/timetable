# ⚡ SlotSync • IIT Gandhinagar Timetable Generator

> A high-performance, clash-free course schedule builder and academic workload optimizer crafted specifically for the students and faculty of the **Indian Institute of Technology Gandhinagar (IITGN)**.

---

## 🌟 Key Features

### 1. 📅 Multi-Semester Support
- Instant switching between **Semester II (2026–27)** and **Semester I (2026–27)**.
- Independent schedule persistence per semester via `localStorage`.

### 2. 🎓 100% Authentic Academic Credit Tracker
- **Real LTPC Breakdown**: Accurately tracks Lecture ($L$), Tutorial ($T$), Practical/Lab ($P$), and Total Credits ($C$).
- **Institute Credit Guidelines**: Real-time evaluation of semester credit load:
  - `Underload`: $< 12$ credits (below standard academic minimum)
  - `Optimal / Standard`: $12 - 20$ credits (recommended balanced pace)
  - `Heavy Load`: $21 - 24$ credits (high workload)
  - `Credit Overload`: $> 24$ credits (requires Senate/DUGC approval)
- **Live Contact Hours Breakdown**: Weekly hours spent in Lectures, Tutorials, and Labs.

### 3. 🚨 Real Conflict Engine & 1-Click Clash Resolver
- Detects overlapping lecture, lab, tutorial, and custom event timings.
- **In-Grid Visual Hazard Alert**: Highlights clashing time blocks directly on the weekly schedule with animated borders.
- **Section Swap Assistant**: Automatically checks for alternate sections (e.g., swapping `ES 101 (E)` to `ES 101 (H)`) or non-clashing electives in the same discipline and resolves conflicts in a single click.

### 4. 🧭 Interactive Slot Explorer ("What Fits Here?")
- Click **any empty time slot** on the weekly grid (e.g. Wednesday 10:00–11:20 / Slot E1).
- Instantly lists all clash-free courses and electives offered in that exact slot with a 1-click `+ Add` button.

### 5. 🎯 Custom Activities & Personal Routine
- Add recurring commitments (Gym, Mess/Dinner, Club meetings, BTP Research, Office hours).
- Visualized on the grid alongside academic classes and synchronized to exported calendars.

### 6. 📤 World-Class Multi-Format Export Suite
- **💻 Desktop Wallpaper (PNG)**: 16:9 ultra high-definition wallpaper formatted for laptop screens.
- **📱 Phone Wallpaper (PNG)**: 9:16 vertical ratio optimized for smartphone lock screens.
- **📄 Ink-Friendly Paper Image (PNG)**: High-contrast, clean white background for low ink printing.
- **📅 RFC 5545 iCalendar (`.ics`)**: Full Google Calendar, Apple Calendar, and Outlook sync with `Asia/Kolkata` (IST) timezone, weekly recurrence, and 10-minute pop-up class reminders.
- **🖨️ Native Print / Vector PDF (`Ctrl+P`)**: Custom `@media print` stylesheet that cleanly fits the entire schedule onto an A4 landscape page with zero UI clutter.
- **🔗 1-Click Shareable URL & QR Code**: Encode schedules into URL query parameters (`?sem=sem2&courses=...`) or scan to load instantly on mobile.

### 7. 📱 Unified Mobile-First Responsive Design
- Replaced outdated split redirects with a single, ultra-fast responsive web application.
- **Day Tabs**: Toggle between `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, and `All Days` on narrow screens for effortless viewing without horizontal pinching.
- **Themes**: Switch seamlessly between **Midnight Glass** (Dark), **Frost Light** (Daytime), and **OLED Pure Black**.

---

## 🏗️ Architecture & Data Pipeline

```
├── index.html              # Main unified responsive web application
├── style.css               # Design tokens, glassmorphism, responsive grid & print stylesheet
├── script.js               # Application state, grid renderer, conflict engine & export suite
├── courses.js              # Complete parsed course database for Sem-I & Sem-II
├── ai-utils.js             # Pure mathematical time overlap, credit metrics & section resolvers
├── ai-optimizer.js         # Honest study window planner, free half-day detector & fatigue analysis
├── analytics.js            # Contact hour distribution & discipline credit breakdown
├── process_timetable.py    # Python automation script parsing official IITGN Excel schedules
└── timetable.xlsx          # Institute timetable workbook
```

### Running the Data Extraction Pipeline
To update the course catalog with a new institute Excel sheet:
```bash
python process_timetable.py
```
This automatically parses:
- Time slots matrix ($A1 \dots P2$)
- Lecture, Tutorial, and Lab codes with exact venue mappings
- Faculty instructors and teaching assistants
- $L-T-P-C$ credit breakdown, prerequisites, and syllabus links
- Department classifications ($CS, EE, ME, MA, HS, ES, etc.$)

---

## 🚀 Deployment

The site is fully client-side and requires no backend server. It can be hosted on **GitHub Pages**, **Cloudflare Pages**, or **Vercel**:

1. **GitHub Pages**:
   - Push to `main` branch.
   - Go to **Repository Settings** > **Pages** > **Deploy from a branch** (`main` / `root`).
2. **Cloudflare Pages**:
   - Connect repository `ashu999gold-dot/timetable` with output directory `./`.

---

Built with pride for the **IIT Gandhinagar** student community.
