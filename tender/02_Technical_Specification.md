# Technical Specification Document
## MLA Cost of Production (COP) Tool — Redevelopment

**Reference:** MLA-COP-REDEV-2026  
**Author:** Meridian Agricultural Consulting Pty Ltd  
**Version:** 1.0 | April 2026

---

## 1. Architecture Overview

### 1.1 Architecture Decisions Summary

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Frontend framework | Vanilla HTML/CSS/JS (no build step) | GitHub Pages compatibility, accessibility, offline-first |
| Responsive approach | Mobile-first CSS Grid/Flexbox | Progressive enhancement, no framework overhead |
| Data persistence | IndexedDB (via idb-keyval) + localStorage fallback | Structured offline data, cross-tab sync potential |
| Charts | Chart.js 4.x | Lightweight, canvas-based, accessible |
| PDF export | jsPDF + html2canvas | Client-side, no server required |
| Analytics | Google Analytics 4 (gtag.js) | Industry standard, GDPR compliant |
| Hosting | GitHub Pages (mini-app subdirectory) | Zero cost, global CDN, immutable releases |
| PWA | Service Worker + Web App Manifest | Offline functionality, installable |

### 1.2 File Structure

```
mla-cop-tool/
├── index.html              # Landing page with tool navigation
├── app.html                # Main calculator SPA (4-step wizard)
├── css/
│   ├── main.css            # Core styles + MLA branding + responsive
│   └── print.css           # Print-optimised stylesheet
├── js/
│   ├── app.js              # SPA router, state management, navigation
│   ├── trading.js          # Step 1 — livestock reconciliation & trading
│   ├── expenses.js         # Step 2 — direct expenses & supplements
│   ├── labour.js           # Step 3 — labour cost entry & allocation
│   ├── overheads.js        # Step 3 — overhead cost entry & allocation
│   ├── results.js          # Step 4 — COP calculations & charts
│   ├── storage.js          # IndexedDB persistence layer
│   ├── service-worker.js   # Offline caching strategy
│   ├── import.js           # Scenario import from legacy tool
│   ├── scenarios.js        # Multi-scenario management
│   ├── analytics.js        # GA4 integration wrapper
│   └── pdf-export.js       # PDF generation (jsPDF wrapper)
├── assets/
│   ├── mla_logo.png         # MLA logo (170×78px)
│   └── icons/              # PWA icons (192px, 512px)
├── case-studies/
│   ├── index.html          # Case studies landing
│   ├── southern-beef.html  # Southern Beef case study
│   ├── prime-lamb.html     # Prime Lamb case study
│   └── goat.html           # Goat case study
├── fact-sheet.html         # How to use the COP Calculator
└── manifest.json           # PWA manifest
```

---

## 2. Vanilla JavaScript vs Frameworks

### 2.1 Why Not a Framework?

Modern JavaScript frameworks (React, Vue, Angular, Svelte) offer compelling developer experiences but introduce significant overhead for a tool of this nature:

| Factor | Vanilla JS | React/Vue/Angular |
|--------|-----------|-------------------|
| Bundle size (gzipped) | ~0 KB (incremental loading) | 30–150 KB minimum |
| Build step required | No | Yes (Webpack/Vite/Parcel) |
| GitHub Pages compatible | ✅ Yes — static files | ⚠️ Requires workaround |
| Offline reliability | ✅ High — no runtime dependencies | ⚠️ Framework must cache fully |
| Accessibility control | ✅ Full, direct DOM access | ⚠️ ARIA must be explicitly managed |
| Screen reader compatibility | ✅ Native HTML semantics | ⚠️ Framework quirks can break AT |
| Long-term maintenance | ✅ No dependency rot | ⚠️ Major version upgrades painful |
| Initial load (2G network) | ✅ Fast | ⚠️ JS parsing overhead |
| SSR/SEO | N/A (authenticated tool) | N/A |

### 2.2 Accessibility Arguments for Vanilla JS

The MLA COP Tool serves an older demographic of farmers who are more likely to use screen readers and assistive technologies. Accessibility is a first-class requirement, not an afterthought.

- **Native HTML semantics** are the most screen-reader-friendly foundation available
- **ARIA live regions** can be managed precisely without framework abstraction
- **Focus management** in multi-step wizards is fully controllable
- **High contrast modes** work natively with CSS custom properties
- **Keyboard navigation** is predictable — no hidden framework event handling

### 2.3 Offline Arguments for Vanilla JS

The tool must work in remote areas with intermittent connectivity:

- **No CDN dependency at runtime** — everything is cached locally after first load
- **No JavaScript runtime errors** from framework hydration failures
- **Service Worker caching** is simpler and more reliable with static files
- **Graceful degradation** is achievable without framework error boundaries

### 2.4 GitHub Pages Compatibility

GitHub Pages serves static files from a repository subdirectory without a build pipeline. This is ideal for a tool intended to be portable, auditable, and long-lived. Framework-based SPAs require either:

- A build step committed to the repo (complex CI/CD)
- Client-side routing workarounds for deep links (HashRouter, etc.)
- The tool lives in the root of a user/org site (name collisions)

Vanilla HTML/JS avoids all of these constraints.

---

## 3. Data Model Design

### 3.1 Core Data Schema

The data model mirrors the existing tool's structure while enabling multi-scenario and multi-enterprise operation:

```javascript
// Root scenario object
{
  id: "uuid-v4",
  scenarioName: "My Farm 2025-26",
  lastModified: "2026-04-20T02:14:00.000Z",
  version: "1.0",

  // Enterprise configuration
  enterprises: {
    cattle: { enabled: true,  dsePercent: 55, label: "Beef" },
    sheep:  { enabled: true,  dsePercent: 45, label: "Prime Lamb" },
    goat:   { enabled: false, dsePercent:  0, label: "Goats" }
  },

  // Per-enterprise data (only enabled enterprises are populated)
  cattle: {
    dressingPercent: 53,
    stock: [
      {
        class: "Cows",          // Display name
        ageBracket: ">2yr",     // Age classification
        opening: 220,
        purchases: 0,
        naturalIncrease: 0,
        sales: 35,
        deaths: 5,
        closing: 220,
        weightOpen: 500,        // kg/head
        valueOpen: 800,         // $/head
        weightClose: 500,
        valueClose: 800,
        salesWeight: 450,       // kg/hd sold
        salesPrice: 1.50,       // $/kg
        purchWeight: 0,
        purchPrice: 0
      }
      // ... Steers, Heifers, Bulls, Calves, Weaners
    ],
    directExpenses: {
      herdHealth: 8000,
      contractors: 0,
      transport: 800,
      sellingCosts: 12000
    },
    supplements: {
      homeGrownTonnes: 0,
      homeGrownPrice: 0,
      purchasedTonnes: 7.7,
      purchasedPrice: 210
    },
    supplementAllocation: 100  // % of supplements to this enterprise
  },

  sheep: {
    woolIncome: 36000,
    dressingPercent: 46,
    stock: [ /* Ewes, Lambs, Rams */ ],
    directExpenses: {
      flockHealth: 8000,
      contractors: 2200,
      transport: 220,
      sellingCosts: 12500,
      shearingCrutching: 12000
    },
    supplements: { /* same structure */ },
    supplementAllocation: 45
  },

  goat: {
    dressingPercent: 38,
    isHarvestingOperation: false,  // Toggle between managed/herding
    stock: [ /* Does, Kids, Chevon, Capretto, Wethers, Bucks */ ],
    directExpenses: {
      herdHealth: 0,
      contractors: 0,
      transport: 0,
      sellingCosts: 0,
      shearingCrutching: 0,
      dairyCosts: 0
    },
    supplements: { /* same structure */ },
    supplementAllocation: 0
  },

  labour: {
    ownerOperator: 70000,
    ownerOperatorUnits: 1.0,    // Full-time equivalents
    familyLabour: 0,
    familyLabourUnits: 0,
    salariedEmployee: 0,
    casualRate: 35,             // $/hr
    casualHrsPerWeek: 0,
    casualWeeksPerYear: 0,
    allocation: {               // % allocation per enterprise
      cattle: 45,
      sheep: 55,
      goat: 0
    }
  },

  overheads: {
    allocationMethod: "dse",    // "dse" | "labour" | "income"
    items: {
      repairsMaintLand: 12000,
      repairsMaintPlant: 8000,
      depreciation: 10000,
      adminExpenses: 9000,
      electricityGas: 8000,
      insurance: 12000,
      pastureCosts: 40000,
      ratesRents: 16000,
      fuelOil: 13000
    },
    allocation: {               // % allocation (used if method=manual)
      cattle: 55,
      sheep: 45,
      goat: 0
    }
  }
}
```

### 3.2 Why This Data Model?

**Per-enterprise blocks** mirror the tabbed interface users already understand. Each enterprise object is self-contained, making it easy to add/remove enterprises and calculate partial COP for any subset.

**DSE-based allocation** is preserved exactly from the existing tool. The `enterprises` object drives both the DSE percentages and which species tabs are shown.

**Stock array per enterprise** matches the existing reconciliation table row-by-row. This ensures calculation continuity and makes import from the legacy tool straightforward.

**Labour and overheads at root level** reflect that these are shared business costs, allocated to enterprises. This is a meaningful distinction from direct enterprise costs.

### 3.3 State Management

A lightweight pub/sub state manager (under 100 lines of vanilla JS) manages application state:

```javascript
const store = createStore(initialState);

// Subscribe to changes
store.subscribe('cattle.stock', renderCattleTable);
store.subscribe('results', renderResultsChart);

// Update state (triggers subscribers)
store.set('cattle.stock[0].sales', 40);
```

This pattern keeps the codebase organised without a framework, using native events and a simple reducer pattern.

---

## 4. Service Worker Strategy for Offline

### 4.1 Caching Strategy

We use a **Cache-First** strategy for all static assets, and a **Network-First** strategy for any remote resources:

```
┌─────────────────────────────────────────────────────────┐
│ Request Type           │ Caching Strategy               │
├─────────────────────────────────────────────────────────┤
│ HTML shells (app.html) │ Cache-first, network update    │
│ CSS/JS assets          │ Cache-first, immutable         │
│ Images (logo, icons)   │ Cache-first, immutable         │
│ External fonts         │ Stale-while-revalidate         │
│ GA4 beacon             │ No caching (sendBeacon)        │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Service Worker Registration

```javascript
// In app.js — register SW on load
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/mini-apps/mla-cop-tool/sw.js')
    .then(reg => console.log('SW registered:', reg.scope))
    .catch(err => console.error('SW registration failed:', err));
}
```

### 4.3 Offline Shell (App Shell Architecture)

The app shell — the minimal HTML, CSS, and JS needed to render the UI — is cached aggressively:

```javascript
// Precache list (in sw.js)
const PRECACHE = [
  '/mini-apps/mla-cop-tool/',
  '/mini-apps/mla-cop-tool/app.html',
  '/mini-apps/mla-cop-tool/css/main.css',
  '/mini-apps/mla-cop-tool/css/print.css',
  '/mini-apps/mla-cop-tool/js/app.js',
  '/mini-apps/mla-cop-tool/js/storage.js',
  '/mini-apps/mla-cop-tool/assets/mla_logo.png',
  // ... all JS modules
];
```

### 4.4 Background Sync

When users complete calculations offline, their data is saved to IndexedDB immediately. A `sync` event is registered so that when connectivity is restored, any pending data can be synchronised (future feature — not in initial scope).

### 4.5 Offline Indicator UI

A subtle status bar appears when the browser is offline:

```html
<div id="offline-banner" class="offline-banner" hidden>
  📵 You're offline — your data is saved locally
</div>
```

---

## 5. myMLA Integration Plan

### 5.1 Integration Architecture

The myMLA integration follows the Auth0 OIDC protocol documented at `ssodoc.mla.com.au`. Since GitHub Pages cannot host server-side code, the integration uses the **Auth0 SPA SDK** with PKCE flow.

```
┌─────────────────┐     ┌──────────────┐     ┌────────────────┐
│   COP Tool       │────▶│  Auth0       │────▶│  myMLA API     │
│ (SPA on GitHub)  │◀────│  Universal Login│◀────│                │
└─────────────────┘     └──────────────┘     └────────────────┘
```

### 5.2 Auth0 Configuration

```javascript
// myMLA Auth0 config (documented per ssodoc.mla.com.au)
const auth0Config = {
  domain: 'mla.auth0.com',          // per ssodoc
  clientId: 'MLA_COP_TOOL_CLIENT',  // to be provisioned
  audience: 'https://api.mla.com.au/cop',
  scope: 'openid profile email offline_access'
};

// PKCE flow (no client secret needed for SPA)
const auth0 = new auth0.WebAuth(auth0Config);
```

### 5.3 Auth Flow

1. **Login:** User clicks "Save to myMLA" → redirects to Auth0 Universal Login
2. **Consent:** User grants permissions (openid, profile, email, offline_access)
3. **Callback:** Auth0 redirects back with authorisation code (URL contains `code`)
4. **Token exchange:** SPA exchanges code for tokens (ID token + access token + refresh token)
5. **Storage:** Tokens stored in localStorage; refresh token enables silent re-authentication

### 5.4 Scopes Used

| Scope | Purpose |
|-------|---------|
| `openid` | Standard OIDC identity claim |
| `profile` | User's name and basic profile |
| `email` | User's email address |
| `offline_access` | Enables refresh tokens for persistent sessions |

### 5.5 API Integration

Once authenticated, the COP tool can call myMLA APIs:

```javascript
// Save scenario to myMLA
const response = await fetch('https://api.mla.com.au/v1/cop/scenarios', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(scenarioData)
});
```

### 5.6 Deferred Implementation Note

The myMLA integration **requires**:
- An Auth0 client ID provisioned by MLA IT
- A myMLA developer account for the consulting team
- API endpoint agreements

We recommend implementing the full myMLA integration in a **Phase 2 enhancement** after initial launch. The tool will be fully functional without it, using local storage for scenario management.

### 5.7 Account Registry

When a user links their scenario to myMLA, a mapping is stored:

```javascript
{
  localScenarioId: "uuid",
  myMLAUserId: "sub claim from ID token",
  lastSynced: "ISO8601",
  remoteScenarioId: "API-assigned ID"
}
```

This allows users to access their scenarios from any device via myMLA.

---

## 6. Google Analytics 4 Integration

### 6.1 Measurement Approach

GA4 is integrated via `gtag.js` with events specific to the COP Calculator workflow:

```javascript
// Global config
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX', {
  'cookie_flags': 'SameSite=None;Secure',
  'transport_type': 'beacon'  // Don't block navigation on analytics
});
```

### 6.2 Events Tracked

| Event Name | Trigger | Parameters |
|------------|---------|-----------|
| `step_started` | User begins a new step | `step_number`, `species` |
| `stock_row_added` | User adds a stock class row | `species`, `stock_class` |
| `calculation_completed` | Results screen loaded | `species`, `cop_lwt`, `cop_dwt`, `margin` |
| `scenario_saved` | User saves scenario | `storage_method` (local/Drive/myMLA) |
| `scenario_loaded` | User loads existing scenario | `source` |
| `benchmark_viewed` | User views benchmark comparison | `species` |
| `export_pdf` | User exports PDF | `species`, `step_count` |
| `fact_sheet_viewed` | Fact sheet page loaded | — |
| `case_study_viewed` | Case study page loaded | `case_study_type` |
| `error_encountered` | Calculation error or validation failure | `error_type`, `step` |

### 6.3 Privacy and Consent

- **No personal data** is sent to GA4 — only anonymous event data
- **IP anonymisation** is enabled (`anonymize_ip: true`)
- **Cookie consent** is managed via a lightweight banner (required in Australia under Privacy Act)
- **Opt-out** is available via `ga-optout` parameter in localStorage

### 6.4 GA4 vs Other Options

| Platform | Pros | Cons |
|----------|------|------|
| GA4 | MLA standard, free, familiar | Privacy concerns, Google dependency |
| Matomo | Self-hosted option, privacy-respecting | Requires server |
| Plausible | Privacy-first, lightweight | Limited agricultural sector use |

**Recommendation:** Use GA4 as MLA's standard. Plausible can be added as a secondary dashboard for privacy-conscious users in a future enhancement.

---

## 7. Responsive Design Strategy

### 7.1 Mobile-First Approach

CSS is written for mobile screens first, with progressive enhancement for larger viewports:

```css
/* Mobile default (320px and up) */
.cattle-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}

/* Tablet (768px and up) */
@media (min-width: 768px) {
  .cattle-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (1024px and up) */
@media (min-width: 1024px) {
  .cattle-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .app-shell {
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

### 7.2 Touch-Friendly Targets

All interactive elements meet minimum touch target sizes (44×44px per WCAG 2.1):

```css
input[type="number"],
button,
select {
  min-height: 44px;
  min-width: 44px;
  padding: 0.75rem;
}
```

### 7.3 Species Tabs

On mobile, species tabs become a full-width dropdown or a scrollable horizontal tab bar:

```css
/* Mobile: scrollable tabs */
.species-tabs {
  overflow-x: auto;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
}

.species-tab {
  scroll-snap-align: start;
  flex-shrink: 0;
  padding: 0.75rem 1.5rem;
}
```

### 7.4 Wizard Step Navigation

The 4-step wizard uses a persistent bottom navigation on mobile and a top progress bar on desktop:

```html
<!-- Mobile: fixed bottom nav -->
<nav class="step-nav-mobile">
  <button data-step="1" class="active">1. Trading</button>
  <button data-step="2">2. Expenses</button>
  <button data-step="3">3. Labour</button>
  <button data-step="4">4. Results</button>
</nav>
```

---

## 8. Accessibility Compliance (WCAG 2.1 AA)

### 8.1 Accessibility Features

| WCAG Criterion | Implementation |
|----------------|---------------|
| 1.1.1 Non-text content | All images have descriptive alt text; icons have aria-labels |
| 1.3.1 Info and relationships | Semantic HTML; `<table>` for reconciliation; `<fieldset>` for form groups |
| 1.3.2 Meaningful sequence | DOM order reflects reading order; no CSS-only reordering |
| 1.4.1 Use of colour | Colour is never the only indicator; icons + text accompany colour |
| 1.4.3 Contrast minimum | All text meets 4.5:1 contrast ratio; large text 3:1 |
| 1.4.4 Resize text | Text scales to 200% without loss of content |
| 1.4.10 Reflow | No horizontal scrolling at 320px width (reflow, no horizontal scroll) |
| 1.4.11 Non-text contrast | UI components have 3:1 contrast against background |
| 2.1.1 Keyboard | All functionality keyboard accessible; logical tab order |
| 2.4.1 Bypass blocks | Skip-to-content link; landmark regions (`<nav>`, `<main>`, `<aside>`) |
| 2.4.3 Focus order | Tab order follows visual/logical flow |
| 2.4.7 Focus visible | Visible focus indicator (2px solid outline, high contrast) |
| 3.1.1 Language of page | `<html lang="en-AU">` |
| 3.2.2 On input | No unexpected context changes on user input |
| 3.3.1 Error identification | Inline errors identified by text, not just colour |
| 3.3.2 Labels or instructions | All inputs have visible labels; field-level help text |
| 4.1.2 Name, role, value | All custom widgets have ARIA roles, names, and states |

### 8.2 Screen Reader Testing

The tool will be tested with:
- **NVDA** (Windows, free)
- **VoiceOver** (macOS/iOS, built-in)
- **JAWS** (Windows, industry standard)

### 8.3 ARIA Live Regions

Dynamic content (calculation results, error messages, benchmark bars) uses ARIA live regions:

```html
<div aria-live="polite" aria-atomic="true" id="results-summary">
  <!-- Results content injected here -->
</div>

<div aria-live="assertive" id="error-region">
  <!-- Errors announced immediately -->
</div>
```

### 8.4 Data Table Accessibility

The stock reconciliation tables are marked up accessibly:

```html
<table role="grid" aria-label="Cattle stock reconciliation">
  <thead>
    <tr>
      <th scope="col" abbr="Stock class">Stock Class</th>
      <th scope="col">Opening</th>
      <!-- ... -->
    </tr>
  </thead>
  <tbody><!-- ... --></tbody>
</table>
```

---

## 9. Performance Targets

### 9.1 Performance Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| First Contentful Paint (FCP) | < 1.5s | Lighthouse |
| Largest Contentful Paint (LCP) | < 2.5s | Lighthouse |
| Time to Interactive (TTI) | < 3.0s | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| First Input Delay (FID) | < 100ms | Lighthouse |
| Total page weight (initial load) | < 500 KB | DevTools |
| Service Worker cache hit rate | > 95% | SW analytics |

### 9.2 Optimisation Techniques

- **Incremental CSS/JS loading** — only load modules for the current step
- **Font subsetting** — use system fonts as fallback to avoid web font download
- **Image optimisation** — MLA logo served as WebP with PNG fallback
- **Lazy loading** — case study content loaded on demand
- **Debounced calculations** — input changes debounced 300ms before recalculating
- **RequestAnimationFrame** — chart updates batched to animation frames

### 9.3 Progressive Loading

```html
<!-- Step modules loaded progressively -->
<script>
  // Load step 1 JS immediately
  loadModule('trading.js').then(() => initTrading());

  // Load remaining steps in background
  ['expenses.js', 'labour.js', 'overheads.js', 'results.js']
    .forEach(src => prefetchScript(src));
</script>
```

---

## 10. Security Considerations

### 10.1 Client-Side Security

Since this is a client-side SPA with no server-side component, security considerations are focused on:

| Risk | Mitigation |
|------|------------|
| XSS via user input | All user input escaped before rendering; CSP header implemented |
| localStorage data exposure | No sensitive data stored; financial data only |
| Scenario data injection | Input validation on all numeric fields; type coercion prevented |
| CDN compromise | All external resources (Chart.js, jsPDF) pinned to specific versions |
| Auth token theft | Tokens stored in memory where possible; short expiry on access tokens |
| CSRF | Not applicable (no server-side state) |

### 10.2 Content Security Policy

A strict CSP is applied via a `<meta>` tag:

```html
<meta http-equiv="Content-Security-Policy"
  default-src 'self';
  script-src 'self' https://cdn.jsdelivr.net https://www.googletagmanager.com 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https://www.mla.com.au;
  connect-src 'self' https://analytics.google.com https://mla.auth0.com;
  font-src 'self';
">
```

### 10.3 GitHub Pages Security

- **HTTPS enforced** by GitHub Pages
- **Subresource integrity** for CDN resources (SRI hashes)
- **No server-side code** — no server vulnerabilities
- **Immutable releases** — each version tagged and archived

### 10.4 Third-Party Libraries — Security Audit

| Library | Version | Purpose | Audit |
|---------|---------|---------|-------|
| Chart.js | 4.4.1 | Charts | npm audit, no known vulnerabilities |
| jsPDF | 2.5.1 | PDF export | npm audit, no known vulnerabilities |
| idb-keyval | 6.2.1 | IndexedDB wrapper | No dependencies, audited |
| uuid | 9.0.0 | UUID generation | No known vulnerabilities |

---

## 11. Deployment Architecture

### 11.1 GitHub Pages Setup

```
Repository: github.com/wine-claw/mini-apps
Branch: gh-pages
Subdirectory: /mla-cop-tool/
URL: https://wine-claw.github.io/mini-apps/mla-cop-tool/
```

### 11.2 Deployment Process

```bash
# Development
git checkout -b feature/new-feature
# ... make changes ...
git push origin feature/new-feature

# Create PR → review → merge to main

# GitHub Actions (on merge to main)
# 1. Run tests (calculation accuracy, accessibility)
# 2. Build (no build step needed, just validation)
# 3. Deploy to gh-pages branch
```

### 11.3 Environment Configuration

```javascript
// js/config.js
export const CONFIG = {
  analyticsId: 'G-XXXXXXXXXX',     // GA4 measurement ID
  auth0Domain: 'mla.auth0.com',
  auth0ClientId: 'MLA_COP_TOOL',   // To be provided
  apiBaseUrl: 'https://api.mla.com.au/v1',
  copBenchmarks: {
    cattle: { avg: 1.77, top20: 1.40, unit: '$/kg lwt' },
    sheep:  { avg: 3.21, top20: 2.50, unit: '$/kg dwt' },
    goat:   { avg: 2.00, top20: 1.50, unit: '$/kg dwt' }
  }
};
```

---

*Document prepared by Meridian Agricultural Consulting Pty Ltd*  
*For MLA COP Tool Redevelopment Project — April 2026*
