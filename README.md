# PaperFlow by KintoCraft — Free Printable Daily Planners & Habit Trackers

**Live Tool:** [https://planner.kintocraft.com](https://planner.kintocraft.com)

**PaperFlow by KintoCraft** is an open-source, privacy-first printable planner and habit tracker studio built with Next.js (App Router + SSG), TypeScript, and Tailwind CSS. Customize time intervals, paper geometry (**A4** & **US Letter**), low-ink stationery palettes, and typography directly in your browser—then print blank sheets for pen-and-paper or prefill text on the sheet and export high-resolution single-page PDFs with zero sign-up.

---

## Real-World Usage Scenarios

### 1. ADHD Visual Time-Blocking & Distraction-Free Daily Planning
- **Try it live:** [ADHD Visual Timebox Printable Planner](https://planner.kintocraft.com/en/daily-planner/adhd-focus-timebox) · [15-Minute Interval Daily Planner](https://planner.kintocraft.com/en/daily-planner/15-minute-intervals)
- **Scenario:** Many neurodivergent folks, students, and deep-work engineers find dense digital calendars overwhelming or distracting. With PaperFlow, you can split your day into soft Morning / Afternoon / Evening color zones, lock in your **Top 3 Priorities**, toggle a **Daily Reward / Micro-Win** box, and print a crisp single-page sheet (or import the exported PDF straight into **iPad GoodNotes / Notability**) so your daily plan stays visible on your desk without app notifications.
- **High-density scheduling:** Need strict 15-minute slots from 6:00 AM to 9:00 PM? PaperFlow automatically splits 30+ slots into a clean two-column timeline that fits mathematically onto one A4 or US Letter page without overflowing onto a messy second page.

### 2. Printable Habit Tracking & 75 Hard / 100-Day Challenges
- **Try it live:** [30-Day Habit Tracker Matrix](https://planner.kintocraft.com/en/habit-tracker/30-day-habit-grid) · [75 Hard Challenge Tracker](https://planner.kintocraft.com/en/habit-tracker/75-hard-challenge-checklist) · [100-Day Milestone Grid](https://planner.kintocraft.com/en/habit-tracker/100-day-goal-challenge)
- **Scenario:** Keeping a physical habit grid taped to a fridge or desk dramatically increases follow-through compared to buried mobile apps. PaperFlow lets you switch between 30-day matrices, weekly family routines, 75 Hard non-negotiable rule trackers, and 100-day milestone grids—customize row counts (5–14 habits), pick circles, squares, or stars, optionally prefill recurring habits on screen, and export a clean, watermark-free PDF in one click.

---

## Key Features

- **100% Client-Side & Private:** No accounts, no tracking of your schedule text, and zero watermarks.
- **Exact A4 & US Letter Geometry:** Engineered for 96 DPI aspect ratios with dedicated `@media print` isolation and 3x pixel-density PDF export (`modern-screenshot` + `jspdf`).
- **Dual Export Channels:** Download a ready-to-share single-page PDF or trigger native browser vector printing.
- **Bilingual Static Architecture:** Full English ([/en](https://planner.kintocraft.com/en)) and Simplified Chinese ([/zh](https://planner.kintocraft.com/zh)) support with 14 pre-configured templates, `hreflang`, JSON-LD structured data, and automatic `sitemap.xml`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Site Generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **PDF Export:** `modern-screenshot` + `jsPDF` (lazy-loaded on click)
- **Hosting:** Vercel

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (redirects to `/en`, or visit `/zh` for Chinese).

### Production Build

```bash
npm run build
npm run start
```

---

Built by **KintoCraft** — [planner.kintocraft.com](https://planner.kintocraft.com)
