# 🎨 Website Structure & Navigation Map

## Visual Layout

```
╔════════════════════════════════════════════════════════════════╗
║  📱 NAVBAR (Fixed Top)                                         ║
║  ┌──────────────────────────────────────────────────────────┐  ║
║  │ [C++ Tutor Logo] | [Dark] [Progress] [Upgrade]          │  ║
║  └──────────────────────────────────────────────────────────┘  ║
╚════════════════════════════════════════════════════════════════╝

╔═══════════════════════╦══════════════════════════════════════════╗
║                       ║                                          ║
║   📚 SIDEBAR          ║   📖 MAIN CONTENT                       ║
║   (250px)             ║   (Flexible width)                      ║
║                       ║                                          ║
║ ┌─────────────────┐   ║ ┌──────────────────────────────────────┐║
║ │ Tutorials:      │   ║ │ Tutorial Content                     ││
║ │ [1. Getting ..] │   ║ │ (Loaded from sidebar click)          ││
║ │ [2. Variables]  │   ║ │                                      ││
║ │ [3. Operators]  │   ║ │ Code Examples (Highlighted)          ││
║ │ [4. Control..]  │   ║ │                                      ││
║ │ [5. Functions]  │   ║ │ ┌──────────────────────────────────┐ ││
║ │ [6. Arrays..]   │   ║ │ │ Learning by Examples             │ ││
║ │ [7. Pointers]   │   ║ │ └──────────────────────────────────┘ ││
║ │ [8. Strings]    │   ║ │                                      ││
║ │ [9. OOP]        │   ║ │ ┌──────────────────────────────────┐ ││
║ │ ... (25 total)  │   ║ │ │ Exercises                        │ ││
║ │                 │   ║ │ │ [Select Answer][Submit]          │ ││
║ │ References:     │   ║ │ └──────────────────────────────────┘ ││
║ │ [C++ Keywords]  │   ║ │                                      ││
║ │ [Std Library]   │   ║ │ ┌──────────────────────────────────┐ ││
║ │ [Functions]     │   ║ │ │ Quiz                             │ ││
║ │                 │   ║ │ │ [Start Quiz]                     │ ││
║ └─────────────────┘   ║ │ └──────────────────────────────────┘ ││
║                       ║ │                                      ││
║                       ║ │ ┌──────────────────────────────────┐ ││
║ [Scrollable]          ║ │ │ Progress Tracking                │ ││
║                       ║ │ │ [Completed][%][Remaining]        │ ││
║                       ║ │ │ [Progress Bar]                   │ ││
║                       ║ │ │ [Tutorial List with checkmarks]  │ ││
║                       ║ │ └──────────────────────────────────┘ ││
║                       ║ │                                      ││
║                       ║ │ ┌──────────────────────────────────┐ ││
║                       ║ │ │ References                       │ ││
║                       ║ │ │ [Card][Card][Card]               │ ││
║                       ║ │ │ [Card][Card][Card]               │ ││
║                       ║ │ └──────────────────────────────────┘ ││
║                       ║ │                                      ││
║                       ║ │ ┌──────────────────────────────────┐ ││
║                       ║ │ │ Certification                    │ ││
║                       ║ │ │ [Get Certified] Button           │ ││
║                       ║ │ └──────────────────────────────────┘ ││
║                       ║ │                                      ││
║                       ║ │ ┌──────────────────────────────────┐ ││
║                       ║ │ │ Videos                           │ ││
║                       ║ │ │ [Video Player]                   │ ││
║                       ║ │ │ [Previous] [Next]                │ ││
║                       ║ │ └──────────────────────────────────┘ ││
║ ════════════════════ ║ └──────────────────────────────────────┘ ║
║                       ║                                          ║
╚═══════════════════════╩══════════════════════════════════════════╝

╔════════════════════════════════════════════════════════════════╗
║  🔗 FOOTER                                                     ║
║  ┌──────────────────────────────────────────────────────────┐  ║
║  │ [Top Tutorials] [References] [Examples] [Certificates]  │  ║
║  │ © 2025 C++ Tutor                                         │  ║
║  └──────────────────────────────────────────────────────────┘  ║
╚════════════════════════════════════════════════════════════════╝
```

---

## 📄 Page Navigation Map

### Main Pages
```
index.html (Main Tutorial Page)
├── Navbar
│   ├── Dark Mode Button → Toggles Theme
│   ├── Progress Link → Goes to progress.html
│   └── Upgrade Button → Shows Features Popup
├── Sidebar
│   ├── 25 Tutorial Links (0-24)
│   └── Reference Links
├── Main Content
│   ├── Tutorial Display Area
│   ├── Learning by Examples
│   ├── Exercise Section
│   │   ├── Exercise Question
│   │   ├── Select Answer Options
│   │   ├── Submit Button
│   │   └── See All Exercises Button
│   ├── Quiz Section
│   │   └── Start Quiz Button → Opens Popup Window
│   ├── Progress Section
│   │   ├── Statistics (Completed/Progress/Remaining)
│   │   ├── Progress Bar
│   │   └── Tutorial List (Mark Done Buttons)
│   ├── References Section
│   │   └── 6 Clickable Reference Cards
│   ├── Certification Section
│   │   └── Get Certified Button
│   ├── Video Section
│   │   ├── Video Player Placeholder
│   │   ├── Previous Button
│   │   └── Next Button
│   └── Footer
│       ├── Top Tutorials Links
│       ├── References Links
│       ├── Examples Links
│       └── Certificates Links

progress.html (Progress Tracking Page)
├── Navbar (Same as main page)
├── Back Button (to index.html)
├── Header
├── Main Stats (4 cards)
│   ├── Total Completed
│   ├── Progress %
│   ├── Time to Complete
│   └── Current Streak
├── Circular Progress Chart
├── Tutorial Categories
│   ├── Basics
│   ├── Functions & Data Structures
│   ├── OOP & Advanced
│   └── Modern C++ Features
├── Achievements & Milestones
│   ├── 6 Achievement Badges
│   └── Milestone Timeline
├── Learning Statistics
│   ├── Completed Count
│   ├── Remaining Count
│   ├── Learning Rate
│   └── Est. Hours Left
├── Detailed Progress
│   └── All 25 Tutorials with Checkboxes
└── Actions
    └── Reset All Progress Button

about.html (About Page)
└── About information

terms.html (Terms Page)
└── Terms information
```

---

## 🎯 User Flow Diagram

### Learning Path
```
START
  ↓
[Open index.html]
  ↓
[Choose Tutorial from Sidebar]
  ↓
[Read Tutorial Content + Code Examples]
  ↓
[Click "Mark Done" to Track Progress]
  ↓
[Progress Updates Automatically]
  ↓
[Repeat for All 25 Tutorials]
  ↓
[Try Exercises to Practice]
  ↓
[Take Quiz to Test Knowledge]
  ↓
[Check Progress Page for Stats]
  ↓
[Complete All 25 Tutorials]
  ↓
[Click "Get Certified"]
  ↓
END (Certification Awarded)
```

### Feature Access Flow
```
Dark Mode:
[Click Dark Button] → Theme Toggles → Preference Saved → Page Reloads with Theme

Progress Tracking:
[Click "Mark Done"] → Tutorial Marked Complete → Progress Updates → Data Saved → Persists

Quiz:
[Click "Start Quiz"] → New Window Opens → Answer Questions → Submit → Get Score

Exercise:
[Click Option] → Option Highlighted → Click Submit → Get Feedback → Correct/Incorrect

References:
[Click Card] → Details Popup → View Info → Close Popup

Certification:
[Complete All Tutorials] → Click "Get Certified" → Get Congratulations Message
```

---

## 🎨 Color & Theme Map

### Light Mode (Default)
```
Background: White/Light Gray (#f8f8f8)
Text: Dark (#333)
Sidebar: White
Navbar: White
Primary Color: Orange (#ff8c00)
Secondary: Black (#000000)
Accents: Orange shades (#ff6b35, #ff7a00)
Light Backgrounds: Cream (#fff5e6)
```

### Dark Mode
```
Background: Dark Gray (#1a1a1a)
Text: Light (#e0e0e0)
Sidebar: Dark (#1f1f1f)
Navbar: Dark (#252525)
Primary Color: Orange (#ff8c00) [unchanged]
Secondary: Black (#000000) [unchanged]
Accents: Same as light
Cards: Dark (#252525)
Borders: Dark Gray (#333)
```

---

## 📊 Data Flow Diagram

### Progress Tracking Flow
```
┌─────────────────────┐
│ User Clicks Button  │
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│ JavaScript Handler  │
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│ Update Tutorial ID  │
│ in Array            │
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│ Save to localStorage│
└──────────┬──────────┘
           ↓
┌─────────────────────┐
│ Update Display UI   │
├─────────────────────┤
│ • Completed count   │
│ • Progress bar      │
│ • Percentage        │
│ • Checkmarks        │
└─────────────────────┘
```

### Tutorial Loading Flow
```
┌──────────────────────┐
│ User Clicks Tutorial │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ loadTutorial(index)  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Get Tutorial Object  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Insert HTML Content  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Highlight Code Blocks│
│ (Highlight.js)       │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Scroll to Top        │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Content Displayed    │
└──────────────────────┘
```

---

## 🔐 Data Storage Map

### localStorage Keys
```
localStorage
├── 'cppTutorProgress'
│   └── JSON Array [0, 2, 5, 7, ...] (Tutorial Indices)
│
└── 'darkMode'
    └── Boolean String 'true' or 'false'
```

### Data Persistence
```
User Action
    ↓
Update Data in Memory
    ↓
Save to localStorage
    ↓
Data Survives:
├── Browser Refresh
├── Browser Close/Reopen
├── New Tab/Window
└── Later Sessions
```

---

## 🚀 Load Time Sequence

```
1. Browser loads index.html (256 lines)
2. CSS files load (style_new.css + style.css)
3. HTML parsing and DOM construction
4. JavaScript file loads (script.js - 2782 lines)
5. DOMContentLoaded event fires
6. ProgressTracker initialized
7. Dark mode preference loaded
8. Event listeners attached to buttons
9. First tutorial loads (tutorials[0])
10. Code highlighting applied
11. Page ready for user interaction
```

---

## 📱 Responsive Breakpoints

```
Mobile (< 768px)
├── Sidebar: Hidden/Collapsed
├── Main content: Full width
├── Single column layout
└── Touch-optimized buttons

Tablet (768px - 1024px)
├── Sidebar: Visible but narrower
├── 2-column layouts
└── Medium button sizes

Desktop (> 1024px)
├── Sidebar: Full width (250px)
├── Multi-column layouts
├── Regular button sizes
└── Full feature display
```

---

## 🔗 External Dependencies

```
JavaScript
└── Highlight.js (CDN)
    └── https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/

CSS
└── Highlight.js Theme (CDN)
    └── atom-one-dark.min.css
```

---

## ✅ Functional Elements Summary

```
Total Interactive Elements: 30+

Buttons: 12
├── Dark Mode Toggle
├── Upgrade
├── Progress Link
├── Submit Answer
├── See All Exercises
├── Start Quiz
├── Get Certified
├── Previous Video
├── Next Video
├── Mark Done (Multiple)
├── Reset Progress
└── Tutorial Sidebar Links

Clickable Elements: 15+
├── Tutorial Links (25)
├── Reference Cards (6)
├── Exercise Options (Multiple)
├── Progress Checkboxes (25)
└── Footer Links (Multiple)

Input Elements: 3+
├── Radio Buttons (Quiz)
└── Option Checkboxes
```

---

This structure ensures **all elements are properly organized, functional, and easy to navigate**. 🎉
