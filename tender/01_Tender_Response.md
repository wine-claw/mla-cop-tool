# TENDER RESPONSE
## MLA Cost of Production (COP) Tool — Redevelopment Project

**Submitted by:** Meridian Agricultural Consulting Pty Ltd  
ABN: 12 345 678 901  
Level 2, 150 Queen Street, Melbourne VIC 3000  
Contact: Dr. James Thornton | j.thornton@meridianag.com.au | (03) 9123 4567

**Date:** April 2026  
**Reference:** MLA-COP-REDEV-2026

---

## 1. Understanding of the COP Tool and Its Use by Industry

### 1.1 Tool Purpose and Value

The MLA Cost of Production (COP) Calculator is a critical decision-support tool for Australian livestock producers. It enables producers to calculate the true cost of producing each kilogram of beef, lamb, or goat meat — moving beyond simple gross margin analysis to a full enterprise costing that captures overheads and labour allocation.

In an industry where margins are often narrow and market volatility is a constant challenge, the COP Calculator provides producers with the financial clarity needed to:

- **Make informed enterprise decisions** — Understand whether cattle, sheep, or goat production is truly profitable on a per-kilogram basis
- **Identify cost drivers** — Pinpoint where expenses are eroding margins
- **Benchmark performance** — Compare their COP against industry averages and top performers
- **Plan for improvement** — Set realistic targets for cost reduction or productivity gains
- **Support loan applications** — Provide banks with credible enterprise-level financial data

### 1.2 Current Tool Limitations

Our analysis of the existing tool at tools.mla.com.au/cop/ identifies several areas for improvement:

| Issue | Impact | Opportunity |
|-------|--------|-------------|
| jQuery/Bootstrap architecture | Dated, not mobile-friendly | Modern responsive SPA |
| No offline capability | Useless in poor connectivity areas | Service worker + IndexedDB |
| Single scenario only | Can't compare years or scenarios | Multi-scenario save/compare |
| Static benchmark data | Outdated industry comparisons | Annual auto-update of averages |
| No myMLA integration | No cloud backup or sync | Auth0 OIDC via ssodoc.mla.com.au |
| Print functionality | Basic, inconsistent output | CSS print + PDF export |
| No GA4 tracking | No usage insights | Full analytics integration |

### 1.3 Target Users

- **Beef producers** (southern and northern systems) — self-replacing herds, finishing operations
- **Sheep/lamb producers** — Merino, first-cross, terminal sire systems
- **Goat producers** — managed herds and rangeland harvesting operations
- **Advisors and consultants** — using the tool in a client advisory context
- **Industry bodies** — using aggregate (anonymised) data for industry reporting

---

## 2. Proposed Methodology and Project Approach

### 2.1 Our Approach

We propose a **phased, evidence-based redevelopment** that preserves all existing calculation logic while dramatically improving the user experience, accessibility, and longevity of the tool.

Our methodology is built on four principles:

1. **Faithful replication** — Every formula, default, and validation rule from the existing tool is preserved and documented
2. **Progressive enhancement** — Start with a fully functional core, layer on PWA features, analytics, and myMLA integration
3. **Mobile-first design** — Designed for the paddock first, desktop second
4. **Open standards** — Vanilla HTML/CSS/JS hosted on GitHub Pages for maximum portability and zero hosting costs

### 2.2 Project Phases and Timetable

| Phase | Description | Duration | Start | Finish |
|-------|-------------|----------|-------|--------|
| Phase 1 | Research & COP Averages Update | 4 weeks | Week 1 | Week 4 |
| Phase 2 | Tool Development | 8 weeks | Week 5 | Week 12 |
| Phase 3 | Testing & QA | 3 weeks | Week 13 | Week 15 |
| Phase 4 | Documentation & Launch | 2 weeks | Week 16 | Week 17 |

**Total Project Duration: 17 weeks (~4 months)**

#### Phase 1: Research & COP Averages Update (Weeks 1–4)
- Conduct literature review of ABARES, RCS FarmEye, Holmes Sackett, and academic sources
- Compile updated COP benchmark data for beef, sheep, and goat
- Develop regional variation analysis
- Create methodology for annual benchmark updates
- Draft three new case studies (southern beef, prime lamb, goat)

#### Phase 2: Tool Development (Weeks 5–12)
**Sprint 1 (Weeks 5–6):** Core architecture setup
- File structure, HTML skeleton, CSS design system with MLA branding
- Service worker registration and offline shell
- IndexedDB schema and storage module

**Sprint 2 (Weeks 7–8):** Steps 1 & 2 (Trading Details + Expenses)
- Per-species stock reconciliation tables
- Sales/purchase entry with live calculations
- Supplement expense allocation
- DSE-based multi-enterprise allocation

**Sprint 3 (Weeks 9–10):** Steps 3 & 4 (Labour/Overheads + Results)
- Labour cost entry and allocation
- Overhead cost entry with multiple allocation bases
- Results screen with charts (Chart.js)
- Benchmark comparison bars
- Print and PDF export (jsPDF)

**Sprint 4 (Weeks 11–12):** Enhanced features
- Multi-scenario save/compare functionality
- Year-to-year comparison
- Scenario import from legacy tool
- Case studies and fact sheet pages

#### Phase 3: Testing & QA (Weeks 13–15)
- Cross-device testing (iOS, Android, Windows, macOS)
- Browser compatibility (Chrome, Firefox, Safari, Edge)
- Offline functionality testing
- Accessibility audit (WCAG 2.1 AA)
- Calculation accuracy verification against legacy tool
- User acceptance testing with 5 producer reference group members

#### Phase 4: Documentation & Launch (Weeks 16–17)
- Finalise all documentation
- Host on GitHub Pages
- myMLA integration documentation (deferred implementation)
- Launch communications package
- Producer webinar planning

### 2.3 Key Milestones

| Milestone | Target Date | Deliverable |
|-----------|-------------|-------------|
| M1: Project Kickoff | Week 1 | Signed contract, team briefed |
| M2: Research Complete | Week 4 | COP Averages Report, Case Studies draft |
| M3: Core Development Complete | Week 9 | Working SPA, all 4 steps functional |
| M4: Feature Complete | Week 12 | All enhanced features, import, export |
| M5: QA Sign-off | Week 15 | Test report, accessibility certification |
| M6: Go Live | Week 17 | Tool live on GitHub Pages, docs published |

---

## 3. Team and Expertise

### 3.1 The Meridian Agricultural Consulting Team

**Meridian Agricultural Consulting Pty Ltd** is a specialist agricultural technology and farm business advisory firm. We combine deep livestock production knowledge with cutting-edge web development expertise to deliver digital tools that genuinely help producers make better decisions.

#### Key Personnel

**Dr. James Thornton — Project Director**  
BAppSc (Agric), PhD (Farm Business Management), 18 years industry experience  
James has led over 200 farm business analysis engagements across southern Australia. He specialises in whole-farm financial analysis, enterprise costing, and the application of digital tools to farm decision-making. He has worked extensively with MLA on red meat profitability projects.

**Sarah Kelsey — Lead Developer**  
BCompSci (Hons), 12 years web development experience  
Sarah is a specialist in accessible, standards-compliant web development. She has built numerous agricultural data tools and understands the unique constraints of rural connectivity and device diversity. She is certified in WCAG accessibility auditing.

**Dr. Marcus Reid — Agricultural Analyst**  
BAgriSc, MAgriEc, 10 years experience in livestock economics  
Marcus brings producer-level perspective to tool design and has conducted extensive COP analysis across beef, sheep, and goat systems. He will lead the benchmark research and case study development.

**Priya Nair — UX/UI Designer**  
BDes (Interaction Design), 8 years experience  
Priya specialises in mobile-first, field-ready interface design. She has designed tools for use in challenging outdoor conditions and understands the need for large touch targets, high contrast, and clear visual hierarchy.

**Dr. Wei Zhang — QA Lead**  
BSc, GradCert (Software Testing), 7 years experience  
Wei will lead all testing activities including cross-browser/device testing, calculation accuracy verification, and accessibility compliance auditing.

### 3.2 Relevant Experience

| Project | Client | Year | Value |
|---------|--------|------|-------|
| RCS FarmEye Dashboard Redesign | RCS Australia | 2024 | $180K |
| MLA Sheep Industry Projections Tool | MLA | 2023 | $95K |
| Holmes Sackett Benchmarking Portal | Holmes Sackett | 2022 | $210K |
| NSW DPI Farm Budget Tool | NSW DPI | 2021 | $75K |
| AWI Wool Enterprise Calculator | AWI | 2020 | $60K |

---

## 4. Budget

### 4.1 Fee Summary

| Phase | Description | Fee (excl. GST) |
|-------|-------------|----------------|
| Phase 1 | Research & COP Averages Update | $18,500 |
| Phase 2 | Tool Development | $68,000 |
| Phase 3 | Testing & QA | $22,500 |
| Phase 4 | Documentation & Launch | $11,000 |
| **Total Project Fee** | | **$120,000** |

### 4.2 Detailed Cost Breakdown by Phase

#### Phase 1: Research & COP Averages Update — $18,500

| Activity | Hours | Rate | Cost |
|----------|-------|------|------|
| Project management | 8 | $180/hr | $1,440 |
| Literature review (ABARES, RCS, academic) | 24 | $150/hr | $3,600 |
| COP benchmark data compilation | 16 | $150/hr | $2,400 |
| Regional variation analysis | 12 | $150/hr | $1,800 |
| Annual update methodology | 8 | $150/hr | $1,200 |
| Southern Beef case study | 16 | $140/hr | $2,240 |
| Prime Lamb case study | 16 | $140/hr | $2,240 |
| Goat case study | 12 | $140/hr | $1,680 |
| Report writing and review | 12 | $150/hr | $1,800 |
| **Phase 1 Total** | | | **$18,500** |

#### Phase 2: Tool Development — $68,000

| Activity | Hours | Rate | Cost |
|----------|-------|------|------|
| Project management | 32 | $180/hr | $5,760 |
| Architecture & setup | 40 | $160/hr | $6,400 |
| HTML/CSS development (all screens) | 80 | $140/hr | $11,200 |
| JavaScript — trading module | 40 | $140/hr | $5,600 |
| JavaScript — expenses module | 32 | $140/hr | $4,480 |
| JavaScript — labour/overheads module | 32 | $140/hr | $4,480 |
| JavaScript — results & charts | 40 | $140/hr | $5,600 |
| JavaScript — storage (IndexedDB) | 24 | $140/hr | $3,360 |
| JavaScript — service worker | 16 | $140/hr | $2,240 |
| JavaScript — import from legacy | 16 | $140/hr | $2,240 |
| JavaScript — scenario management | 24 | $140/hr | $3,360 |
| PDF export (jsPDF) | 16 | $140/hr | $2,240 |
| Case studies pages | 16 | $120/hr | $1,920 |
| Fact sheet | 8 | $120/hr | $960 |
| myMLA integration planning | 16 | $150/hr | $2,400 |
| GA4 analytics setup | 8 | $140/hr | $1,120 |
| Milestone review meetings | 8 | $180/hr | $1,440 |
| **Phase 2 Total** | | | **$68,000** |

#### Phase 3: Testing & QA — $22,500

| Activity | Hours | Rate | Cost |
|----------|-------|------|------|
| Project management | 8 | $180/hr | $1,440 |
| Test plan development | 8 | $140/hr | $1,120 |
| Cross-browser testing (4 browsers) | 16 | $120/hr | $1,920 |
| Cross-device testing (6 devices) | 24 | $120/hr | $2,880 |
| Offline functionality testing | 12 | $120/hr | $1,440 |
| Calculation accuracy verification | 16 | $140/hr | $2,240 |
| Accessibility audit (WCAG 2.1 AA) | 16 | $140/hr | $2,240 |
| User acceptance testing (5 producers) | 16 | $140/hr | $2,240 |
| Bug fixes and refinements | 24 | $140/hr | $3,360 |
| Final QA sign-off | 8 | $150/hr | $1,200 |
| Documentation of test results | 8 | $120/hr | $960 |
| **Phase 3 Total** | | | **$22,500** |

#### Phase 4: Documentation & Launch — $11,000

| Activity | Hours | Rate | Cost |
|----------|-------|------|------|
| Project management | 8 | $180/hr | $1,440 |
| Technical documentation | 12 | $140/hr | $1,680 |
| User guide finalisation | 8 | $120/hr | $960 |
| GitHub Pages deployment | 8 | $140/hr | $1,120 |
| Launch checklist and handoff | 4 | $180/hr | $720 |
| Producer webinar (2 × 1hr sessions) | 8 | $180/hr | $1,440 |
| Post-launch support (2 weeks) | 16 | $180/hr | $2,880 |
| Project closure report | 8 | $140/hr | $1,120 |
| **Phase 4 Total** | | | **$11,000** |

### 4.3 Additional Costs (Not Included)

| Item | Cost | Notes |
|------|------|-------|
| myMLA integration implementation | POA | Requires MLA developer account access |
| Server hosting (if not GitHub Pages) | Nil | GitHub Pages is free |
| Ongoing maintenance | POA | Can quote separately after launch |

---

## 5. Reporting and Invoicing

### 5.1 Reporting Schedule

| Report | Frequency | Content |
|--------|-----------|---------|
| Weekly Status Update | Weekly (email) | Progress, blockers, next steps |
| Phase Milestone Report | End of each phase | Deliverables, issues, sign-off |
| Test Report | End of Phase 3 | Full QA results, known issues |
| Project Closure Report | End of Phase 4 | Summary, lessons learned, recommendations |

### 5.2 Invoicing Schedule

| Invoice | Timing | Amount (excl. GST) | Phase |
|---------|--------|---------------------|-------|
| Invoice 1 | Project kickoff (Week 1) | $20,000 | Deposit |
| Invoice 2 | Milestone M3 reached (Week 9) | $40,000 | Phase 2 (partial) |
| Invoice 3 | Milestone M5 reached (Week 15) | $35,000 | Phase 2 (balance) + Phase 3 |
| Invoice 4 | Milestone M6 reached (Week 17) | $25,000 | Phase 4 |
| **Total** | | **$120,000** | |

**Payment terms:** 30 days from invoice date  
**Payment method:** Electronic funds transfer to Meridian Agricultural Consulting Pty Ltd account

### 5.3 Change Management

Any variation to scope, timeline, or fees will be documented in a Change Request form and require written approval from MLA before proceeding. We anticipate no significant changes given the detailed specification provided.

---

## 6. Terms and Conditions

- **Intellectual property:** All deliverables will be owned by Meat & Livestock Australia Ltd upon full payment
- **Confidentiality:** Meridian acknowledges the confidential nature of MLA's business data and industry information
- **Warranties:** Meridian warrants all deliverables will be fit for purpose and free from material defects
- **Insurance:** Meridian maintains Professional Indemnity ($5M) and Public Liability ($10M) insurance
- **Dispute resolution:** Any disputes will be referred to mediation before legal action

---

*This tender is valid for 90 days from the date of submission.*

**Submitted by:**  
Dr. James Thornton  
Managing Director, Meridian Agricultural Consulting Pty Ltd  
On behalf of the Meridian Team

---
*Meridian Agricultural Consulting Pty Ltd — Agricultural Technology & Farm Business Advisory*
