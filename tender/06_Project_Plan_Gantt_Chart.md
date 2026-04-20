# Project Plan & Gantt Chart
## MLA Cost of Production Tool — Redevelopment

**Reference:** MLA-COP-REDEV-2026  
**Prepared by:** Meridian Agricultural Consulting Pty Ltd  
**Date:** April 2026  
**Project Duration:** 17 Weeks (~4 Months)

---

## 1. Project Overview

### 1.1 Objectives

1. Redevelop the MLA Cost of Production (COP) Calculator as a modern, responsive single-page web application
2. Improve accessibility, offline functionality, and cross-device compatibility
3. Update benchmark data and create three new case studies (beef, sheep, goat)
4. Launch on GitHub Pages as a mini-app
5. Document myMLA integration for future implementation

### 1.2 Success Criteria

| Criterion | Target |
|-----------|--------|
| All 4 calculation steps functional | 100% match to legacy tool |
| Responsive on mobile, tablet, desktop | WCAG 2.1 AA compliant |
| Offline functionality | Works without internet after first load |
| GA4 analytics integrated | Events firing on all key user actions |
| Benchmark data current | 2024–25 data from ABARES/RCS FarmEye |
| Case studies complete | 1 per species, full input/output data |
| Launch on GitHub Pages | `wine-claw.github.io/mini-apps/mla-cop-tool/` |

---

## 2. Project Phases and Work Packages

### Phase 1: Research & COP Averages Update — Weeks 1–4

**Objective:** Compile current benchmark data and create new case studies.

| Week | Work Package | Tasks | Deliverable |
|------|-------------|-------|-------------|
| 1 | Project kickoff | Contract signed, team briefed, SharePoint access established, stakeholder intro calls | Project charter, communication plan |
| 1 | Literature review | ABARES reports, RCS FarmEye data, MLA publications, academic literature, goat industry data | Annotated bibliography |
| 2 | Benchmark data compilation | Extract COP figures by species/region, calculate averages, identify gaps | Draft benchmark table |
| 2 | Regional variation analysis | Map NLUS zones to COP data, document regional differences | Regional variation report |
| 3 | Annual update methodology | Design process for future annual benchmark refresh | Benchmark update procedure |
| 3 | Southern Beef case study | Complete farm profile, trading details, expenses, labour/overheads, results | Draft CS-1 |
| 4 | Prime Lamb case study | Complete farm profile, trading details, expenses, labour/overheads, results | Draft CS-2 |
| 4 | Goat case study | Complete farm profile, trading details, expenses, labour/overheads, results | Draft CS-3 |
| 4 | Phase 1 review | Internal QA of all deliverables, MLA sign-off | Phase 1 completion report |

**Phase 1 Milestone (M2): Research Complete** — End of Week 4

### Phase 2: Tool Development — Weeks 5–12

**Objective:** Build the complete COP Calculator SPA.

#### Sprint 1: Core Architecture (Weeks 5–6)

| Task | Description | Deliverable |
|------|-------------|-------------|
| S1.1 | Project scaffolding | GitHub repo, branches, file structure, README |
| S1.2 | HTML shell — index.html | Landing page with MLA branding, navigation |
| S1.3 | HTML shell — app.html | SPA shell with step navigation, species tabs |
| S1.4 | CSS design system | MLA colours, typography, responsive grid, utility classes |
| S1.5 | Print CSS | @media print styles, A4-optimised layout |
| S1.6 | PWA manifest | manifest.json with app icons, theme colours |
| S1.7 | Service worker shell | sw.js with precache list, cache-first strategy |
| S1.8 | IndexedDB storage layer | storage.js with CRUD operations, schema v1 |

#### Sprint 2: Steps 1 & 2 — Trading & Expenses (Weeks 7–8)

| Task | Description | Deliverable |
|------|-------------|-------------|
| S2.1 | Stock reconciliation tables | Dynamic tables per species, add/remove rows |
| S2.2 | Sales/purchase entry | Inline editing, live weight/value calculations |
| S2.3 | Inventory value tracking | Opening/closing values, change in inventory calc |
| S2.4 | Wool income (sheep) | Wool sales entry |
| S2.5 | Direct expenses forms | Per-species expense entry, GST-free note |
| S2.6 | Supplement expense forms | Home-grown/purchased, tonnes/price, DSE allocation |
| S2.7 | Validation & error handling | Inline errors, required fields, reconciliation check |
| S2.8 | Step navigation | Progress indicator, next/back buttons |

#### Sprint 3: Steps 3 & 4 — Labour, Overheads & Results (Weeks 9–10)

| Task | Description | Deliverable |
|------|-------------|-------------|
| S3.1 | Labour cost entry | Owner-operator, family, salaried, casual |
| S3.2 | Labour allocation | DSE/labour/income basis toggle, % sliders |
| S3.3 | Overhead cost entry | All 9 overhead categories |
| S3.4 | Overhead allocation | Same basis toggle as labour |
| S3.5 | COP calculation engine | Core formulas per SPEC.md |
| S3.6 | Results screen | Income/expense breakdown, COP $/kg lwt/dwt |
| S3.7 | Benchmark comparison bars | Visual bars with colour coding |
| S3.8 | Chart.js integration | Bar chart for income vs COP |

#### Sprint 4: Enhanced Features (Weeks 11–12)

| Task | Description | Deliverable |
|------|-------------|-------------|
| S4.1 | Scenario management | Save/load/delete scenarios, scenario list |
| S4.2 | Year-to-year comparison | Side-by-side comparison view |
| S4.3 | Legacy import | Parse old tool URL/LocalStorage format, import to new |
| S4.4 | PDF export | jsPDF integration, formatted output |
| S4.5 | Case studies pages | 3 HTML pages with full data |
| S4.6 | Fact sheet page | How-to guide in printable format |
| S4.7 | GA4 analytics integration | gtag.js, all event tracking |
| S4.8 | Offline indicator UI | Banner, sync status |
| S4.9 | myMLA integration planning | Auth0 config documented, deferred impl. |

**Phase 2 Milestone (M3): Core Development Complete** — End of Week 9  
**Phase 2 Milestone (M4): Feature Complete** — End of Week 12

### Phase 3: Testing & QA — Weeks 13–15

| Week | Work Package | Tasks | Deliverable |
|------|-------------|-------|-------------|
| 13 | Test plan | Review all requirements, map to test cases, define pass criteria | Test plan document |
| 13 | Calculation accuracy | Verify all 4 steps match legacy tool outputs on all 3 species | Calculation verification report |
| 13 | Cross-browser testing | Chrome, Firefox, Safari, Edge — Windows, macOS | Browser test matrix |
| 14 | Cross-device testing | iPhone, iPad, Android phone, Android tablet, desktop | Device test matrix |
| 14 | Offline testing | Airplane mode, service worker cache, IndexedDB data persistence | Offline test report |
| 14 | Accessibility audit | WCAG 2.1 AA checklist, screen reader testing (VoiceOver/NVDA) | Accessibility report |
| 15 | User acceptance testing | 5 producer reference group members test full workflow | UAT sign-off |
| 15 | Bug fixes | Resolve all P1/P2 bugs from testing | Fixed build |
| 15 | Final QA | Full regression test, final build | QA sign-off certificate |

**Phase 3 Milestone (M5): QA Sign-off** — End of Week 15

### Phase 4: Documentation & Launch — Weeks 16–17

| Week | Work Package | Tasks | Deliverable |
|------|-------------|-------|-------------|
| 16 | Technical documentation | Architecture, API design, deployment procedure | Tech docs |
| 16 | User guide update | Integrate fact sheet, case studies into tool | Final user guide |
| 16 | GitHub Pages deployment | Configure repo, push to gh-pages, verify URL | Live tool |
| 16 | myMLA integration docs | Auth0 setup guide, deferred implementation notes | Integration guide |
| 17 | Launch comms | Tool announcement, social media, producer email | Launch package |
| 17 | Producer webinar | 2 × 1-hour webinars (intro to tool, walkthrough) | Recordings published |
| 17 | Project closure | Lessons learned, handover to MLA team, final invoice | Closure report |

**Phase 4 Milestone (M6): Go Live** — End of Week 17

---

## 3. Gantt Chart

```
PHASE 1: Research & COP Averages Update (4 weeks)
         | W1 | W2 | W3 | W4 |
Kickoff & Setup         |████|
Literature Review       |████|    |
Benchmark Compilation   |████|████|
Regional Variation      |    |████|    |
Annual Update Method.   |    |████|
Southern Beef CS        |    |████|    |
Prime Lamb CS           |    |    |████|
Goat CS                 |    |    |████|
Phase 1 Review          |    |    |████|

PHASE 2: Tool Development (8 weeks)
         | W5 | W6 | W7 | W8 | W9 |W10 |W11 |W12 |
Sprint 1: Architecture |████|████|    |    |    |    |    |    |
Sprint 2: Steps 1&2   |    |████|████|████|    |    |    |    |
Sprint 3: Steps 3&4   |    |    |    |████|████|████|    |    |
Sprint 4: Features    |    |    |    |    |    |████|████|████|
M3: Core Dev Complete  |    |    |    |    |████|    |    |    |
M4: Feature Complete   |    |    |    |    |    |    |    |████|

PHASE 3: Testing & QA (3 weeks)
         |W13 |W14 |W15 |
Test Plan           |████|    |
Calculation Verify  |████|    |
Browser Testing     |████|    |
Device Testing      |    |████|    |
Offline Testing     |    |████|    |
Accessibility Audit |    |████|    |
UAT                 |    |    |████|
Bug Fixes           |    |    |████|
Final QA            |    |    |████|

PHASE 4: Docs & Launch (2 weeks)
         |W16 |W17 |
Tech Docs        |████|    |
User Guide       |████|    |
GitHub Deploy    |████|    |
myMLA Docs       |████|    |
Launch Comms     |    |████|
Webinars         |    |████|
Project Closure  |    |████|
M6: GO LIVE      |    |████|
```

---

## 4. Resource Allocation

### 4.1 Team Hours by Phase

| Role | Phase 1 | Phase 2 | Phase 3 | Phase 4 | Total |
|------|--------:|--------:|--------:|--------:|------:|
| Project Director (PM) | 8 | 32 | 8 | 16 | 64 |
| Lead Developer | 0 | 120 | 16 | 8 | 144 |
| Agricultural Analyst | 80 | 0 | 8 | 8 | 96 |
| UX/UI Designer | 8 | 48 | 8 | 8 | 72 |
| QA Lead | 0 | 24 | 56 | 8 | 88 |
| **Total hours** | **96** | **224** | **96** | **48** | **464** |

### 4.2 Fee by Phase

| Phase | Fee (excl. GST) |
|-------|----------------:|
| Phase 1 | $18,500 |
| Phase 2 | $68,000 |
| Phase 3 | $22,500 |
| Phase 4 | $11,000 |
| **Total** | **$120,000** |

---

## 5. Dependencies and Risks

### 5.1 Key Dependencies

| Dependency | Owner | Risk if Delayed | Mitigation |
|------------|-------|----------------|------------|
| MLA branding assets (logo, colours) | MLA | CSS can't be finalised | Use documented hex values from SPEC |
| Legacy tool access for import testing | MLA | Import feature untested | Build generic import; defer tool-specific parsing |
| Auth0 client ID for myMLA | MLA IT | myMLA integration deferred | Document integration; proceed without it |
| Producer reference group for UAT | MLA | UAT feedback late | MLA to recruit 5 producers in Week 12 |
| RCS FarmEye data access | MLA/RCS | Benchmark figures delayed | Use published reports (public) |

### 5.2 Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Scope creep — additional features requested mid-project | Medium | High | Change request process; MLA sign-off required |
| GitHub Pages routing issues for SPA | Low | Medium | Use hash-based routing or configure 404.html |
| IndexedDB data loss on browser update | Low | High | Export/import functionality; backup reminder |
| Accessibility issues with Chart.js | Low | Medium | Test with NVDA/VoiceOver early; use aria-labels |
| Producer UAT feedback requires significant rework | Medium | Medium | Build feedback loop in Week 14; triage issues |
| Complex goat reconciliation confusing for test users | Medium | Medium | Simplify UI labels; add help tooltips |
| Benchmark data inconsistency across sources | Low | Low | Use weighted average; document methodology |

---

## 6. Acceptance Criteria

### 6.1 Phase Acceptance

| Milestone | Sign-off Required |
|-----------|------------------|
| M2: Research Complete | Dr. James Thornton (Meridian) + MLA PM |
| M3: Core Development Complete | Sarah Kelsey (Meridian) + MLA PM |
| M4: Feature Complete | Sarah Kelsey (Meridian) + MLA PM |
| M5: QA Sign-off | Dr. Wei Zhang (Meridian) + MLA PM |
| M6: Go Live | All parties |

### 6.2 Definition of Done (for tool)

| Feature | Done When |
|---------|----------|
| Step 1 (Trading) | All 3 species tabs work; reconciliation validates; calculations match legacy |
| Step 2 (Expenses) | All expense categories editable; supplement allocation correct |
| Step 3 (Labour/Overheads) | All allocation bases work; costs sum correctly |
| Step 4 (Results) | COP matches legacy tool ±$0.01/kg; benchmark bars render; chart displays |
| Offline | Tool loads and functions with airplane mode after initial load |
| Print/PDF | A4 printout contains all results; PDF export opens in Adobe Reader |
| Responsive | Usable on 320px wide mobile; no horizontal overflow |
| Accessibility | Passes WCAG 2.1 AA checklist; no keyboard traps |
| Import | Legacy scenario URL parses correctly to new format |
| Scenarios | Save, load, compare, delete all work without data loss |

---

## 7. Communication Plan

| Meeting | Frequency | Attendees | Format |
|---------|-----------|-----------|--------|
| Weekly status | Weekly | Meridian PM + MLA PM | Video call (30 min) |
| Phase review | End of each phase | Full project team | Video call (1 hr) |
| UAT feedback | Week 14–15 | Meridian + producer group | Email + call |
| Launch check-in | Week 16–17 | Full team | Video call (1 hr) |
| Ad-hoc issues | As needed | Meridian PM | Email/chat |

---

*Project plan prepared by Meridian Agricultural Consulting Pty Ltd*  
*MLA COP Tool Redevelopment Project — April 2026*  
*Reference: MLA-COP-REDEV-2026 / D6*
