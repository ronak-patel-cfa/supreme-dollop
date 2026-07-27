# CFA Level I Daily Study Planner

A comprehensive, interactive web-based study planner for the CFA Level I exam, optimized for slow learners with detailed daily task planning, curated resources, and substantive study notes.

## Features

✅ **200+ Days of Study Data** (Aug 8, 2025 - Feb 24, 2026)
- Phase A (Aug-Nov): 500 hours course completion
- Phase B (Dec-Feb): 250 hours final review + mock exams
- Exam day motivational splash screen

✅ **Intelligent Daily Planning**
- Weekday max: 3 hours | Weekend max: 6 hours
- Slow learner optimization: catch-up days every 7 days
- Spaced repetition: review previous topics every Monday
- Ethics micro-task integrated daily (15-20 min)

✅ **Interactive Daily Tasks**
- Granular, meaningful tasks with time estimates
- Checkbox persistence via localStorage
- Real-time progress tracking
- Task completion status saved per date

✅ **10 Topic Cheat Sheets**
- Key concepts summaries
- Actual CFA Level I formulas
- Common exam traps & tricks
- IFRS vs GAAP differences (FSA)
- Personal notes per topic (saved locally)

✅ **Curated Free Resources**
- YouTube playlists (Mark Meldrum, IFT, Kaplan)
- Free practice question banks
- Formula sheets
- Official CFA Institute links
- Study strategy tips

✅ **Responsive Design**
- Full mobile & tablet support
- Sidebar collapses to dropdown on <768px screens
- Smooth slide animations between days
- Dark mode toggle

✅ **Offline-First**
- Works entirely offline after initial load
- No external API calls (all data embedded)
- localStorage for all persistence
- Vanilla JavaScript only (no frameworks)

## File Structure

```
/cfa-planner/
├── index.html         ← Daily Tasks (main page)
├── notes.html         ← Topic Cheat Sheets
├── resources.html     ← Free Resources Hub
├── data.js            ← Study plan data + utilities
├── styles.css         ← Responsive styling
└── README.md          ← This file
```

## How to Use

### 1. Open the App
Simply open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
The app is fully self-contained - no server needed.

### 2. Daily Tasks Page (index.html)
- **Countdown bar**: Shows days until exam (Feb 24, 2026)
- **Date sidebar**: Browse all 200 study days with progress indicators
  - 🟢 Green dot = all tasks completed
  - 🟡 Yellow dot = some tasks completed
  - ⚫ Grey dot = not started
- **Main card**: Shows today's tasks, ethics requirement, and resources
- **Navigation**: Use ‹ Previous and Next › buttons or click dates in sidebar
- **Task checkboxes**: Check off tasks as you complete them
- **Progress bar**: Visual indicator of daily completion

### 3. Notes Page (notes.html)
- **Topic tabs**: Click any of 10 topics to view cheat sheets
- **Concepts**: Key ideas explained in your own language
- **Formulas**: All important formulas in styled boxes
- **Exam traps**: Common mistakes and gotchas per topic
- **Personal notes**: Add your own notes, mnemonics, study tips
  - Notes saved to localStorage automatically

### 4. Resources Page (resources.html)
- **YouTube channels**: Free playlists from Mark Meldrum, IFT, etc.
- **Practice questions**: Free question banks (CFA official, AnalystPrep, etc.)
- **Formula sheets**: Quick reference PDFs
- **Official CFA links**: Curriculum, policies, Code of Ethics
- **Study tools**: Anki decks, calculator tutorials, study tips

### 5. Dark Mode
- Click 🌙 button in navbar to toggle dark/light mode
- Preference saved in localStorage

## ⭐ Slow Learner Optimization (You!)

This planner is **specifically optimized for slow learners**:

- ✅ **65% Learning + 35% Practice per module** (not just video watching)
- ✅ **~300 total hours** (vs ~200 for average candidates)
- ✅ **Daily practice questions** built into every study day
- ✅ **Catch-up days every 7 days** (deep review, weak area drilling)
- ✅ **Spaced repetition every Monday** (revisit previous topics)
- ✅ **30+ practice questions per session minimum** (weekends)
- ✅ **15-20 min ethics daily** (non-negotiable, integrated)

### Time Breakdown Example (Slow Learner):
```
Module: "Time Value of Money in Finance" (299 min official time)

Your Schedule:
- Day 1 (6 hrs): Learn TVM Part 1 (180 min) + Practice (90 min) + Ethics (30 min)
- Day 2 (6 hrs): Learn TVM Part 2 (119 min) + Practice (90 min) + Review (61 min)

Total: 299 min learning + 180 min practice = 479 min (8 hours)
That's 50% MORE time than just the module learning time!
```

---

## Study Plan Overview

### Phase A (Aug 8 - Nov 30) - Course Completion (Learning + Practice)
**Topic Progression:**
1. Quant Part 1 (LM1-5) — 20 hrs
2. Financial Statement Analysis (LM1-12) — 55 hrs
3. Fixed Income (LM1-19) — 55 hrs
4. Equity Investments (LM1-8) — 55 hrs
5. Corporate Issuers (LM1-7) — 35 hrs
6. Alternative Investments (LM1-7) — 40 hrs
7. Derivatives (LM1-10) — 40 hrs
8. Quant Part 2 (LM6-11) — 65 hrs
9. Portfolio Management (LM1-6) — 30 hrs
10. Economics (LM1-8) — 30 hrs

**Ethics:** Integrated daily (15-20 min) + intensive review in Phase B

### Phase B (Dec 1 - Feb 23) - Final Review (250 hours)
- Weekdays: Topic-specific drills + weak area revision
- Weekends: Full 3-hour mock exams
- Intensive Ethics review

### Exam Day (Feb 24, 2026)
- No tasks shown
- Motivational splash screen only
- Trust your preparation!

## Slow Learner Optimization

This plan is specifically designed for candidates who need more time:

1. **Catch-up Days** (every 7 days)
   - No new material
   - Deep review of that week's topics
   - Focused practice on weak areas

2. **Spaced Repetition**
   - Revisit previous topics every Monday
   - Key formulas reviewed regularly

3. **Granular Task Breakdown**
   - Each task is specific (not vague)
   - Examples: "Solve 20 TVM questions" not "Practice"
   - Time estimates help manage daily 3-hr limit

4. **Ethics Emphasis**
   - 15-20 min every single day (non-negotiable)
   - 75 hours total (12.5% of exam)
   - Both daily micro-tasks + intensive Phase B study

5. **Practice Focus**
   - Minimum 30 questions/day on weekends
   - Minimum 15 questions/day on weekdays
   - Error log tracking

## Data Structure

All study data is in `data.js` as a JSON object containing:

```javascript
{
  "date": "2025-08-08",
  "dayOfWeek": "Friday",
  "dayType": "weekday | weekend | catchup | mock | exam",
  "phase": "A | B",
  "topic": "Topic Name",
  "subTopic": "LM1-LM5",
  "sessionType": "learn | practice | revision | mock | rest",
  "hoursAllocated": 3,
  "tasks": [
    {
      "id": "task-0-1",
      "label": "Read LM1: Nature & Purpose of Financial Statements (pg 1-45)",
      "time": 45,
      "done": false
    }
  ],
  "ethicsTask": "Read Standard I-A: Knowledge of the Law — Review 2 exam examples",
  "resources": ["https://youtube.com/..."]
}
```

## localStorage Keys

The app automatically saves to browser localStorage:

- `task-{DATE}-{TASK_ID}`: Task completion status (true/false)
- `notes-{TOPIC}`: Personal notes per topic (text)
- `darkMode`: Dark mode preference (true/false)

All data persists across browser refreshes and sessions.

## Color-Coded Topics

Topics are color-coded for quick visual identification:

- 🔵 Quant Part 1 & 2: Blue (#2563EB)
- 🟣 Financial Statement Analysis: Purple (#9333EA)
- 🟦 Fixed Income: Teal (#0891B2)
- 🟢 Equity Investments: Green (#16A34A)
- 🟠 Corporate Issuers: Orange (#EA580C)
- 🟤 Alternative Investments: Brown (#92400E)
- 🔴 Derivatives: Red (#DC2626)
- 🟪 Portfolio Management: Indigo (#4F46E5)
- 🟨 Economics: Yellow (#EAB308)
- 🟡 Ethics: Gold (#D97706)

## Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

Requires modern CSS Grid + CSS Variables support.

## Tips for Success

1. **Stick to the Schedule**: 3 hrs weekdays, 6 hrs weekends
2. **Don't Skip Ethics**: Daily 15-20 min micro-tasks add up to 75 hours
3. **Use the Catch-up Days**: Every 7 days, focus on weak areas
4. **Do Practice Questions**: Minimum 15-30/day; build error log
5. **Review Regularly**: Use Anki decks or re-read notes weekly
6. **Take Full Mock Exams**: Every weekend starting in December
7. **Trust the Process**: 750 hours over 200 days = deliberate practice

## Customization

To modify the study plan:

1. Edit `data.js` - Change topic order, hour allocations, or task descriptions
2. Edit `styles.css` - Change colors, fonts, or responsive breakpoints
3. Edit `notes.html` - Add or update cheat sheet content
4. Edit `resources.html` - Add new resource links

All changes are reflected immediately when the page reloads.

## Technical Details

- **Framework**: Vanilla JavaScript (no dependencies)
- **Storage**: Browser localStorage for persistence
- **Styling**: Pure CSS3 with CSS Variables for theming
- **Fonts**: Google Fonts (Inter)
- **Responsiveness**: CSS Grid + Flexbox + Media Queries
- **Animations**: CSS transitions + keyframes

## No External Dependencies

This app is completely self-contained:
- ✅ No npm packages
- ✅ No build process needed
- ✅ No backend server required
- ✅ No API calls (offline-capable)
- ✅ No frameworks (React, Vue, etc.)

Just open `index.html` in a browser and start studying!

## License

Free to use for CFA Level I exam preparation.

---

**Good luck with your CFA Level I exam! You've got this! 💪**
