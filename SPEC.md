# MLA Cost of Production (COP) Tool — Redevelopment Specification

## Project Overview
Redevelop MLA's Cost of Production Calculator as a modern, responsive web app hosted as a mini-app on GitHub Pages. The tool must match existing functionality while improving usability, accessibility, and cross-device compatibility.

## Existing Tool Analysis

### Architecture
- **Current**: Legacy jQuery/Bootstrap SPA at tools.mla.com.au/cop/
- **4-step wizard**: Trading Details → Expenses → Labour & Overheads → Cost of Production (Results)
- **3 species tabs**: Cattle, Sheep, Goat (user selects which enterprises they run)
- **Multi-enterprise support**: DSE-based allocation of overheads/labour across enterprises

### Branding (from live tool)
- **MLA Logo**: mla_logo_v2.png (170x78px, white background)
- **Primary green**: rgb(0, 102, 51) / #006633
- **Secondary green**: rgb(30, 147, 104) / #1E9368
- **Orange accent**: rgb(255, 102, 51) / #FF6633
- **Yellow highlight**: rgb(255, 226, 126) / #FFE27E
- **Light green table**: rgb(165, 208, 191) / #A5D0BF
- **Red for errors**: rgb(253, 62, 62)
- **Blue links**: rgb(0, 100, 210) / #0064D2
- **Teal text**: rgb(0, 147, 111) / #00936F
- **Body text**: rgb(51, 51, 51)
- **Footer**: © 2014 Meat & Livestock Australia Limited ABN 39 081 678 364

### Step 1: Trading Details
Per species tab, collects:
- **Scenario name** (free text)
- **Livestock reconciliation table** (Opening, Purchases, Natural Increase, Sales, Deaths, Closing)
  - Cattle stock classes: Cows (>2yr), Calves (0-6mo), Weaners (7-12mo), Heifers (1-2yr), Steers 1yr (1-2yr), Steers 2yr (>2yr), Bulls (>2yr)
  - Sheep stock classes: Ewes, Lambs, Rams
  - Goat stock classes: Does, Kids, Capretto, Chevon, Wethers, Bucks
- **Inventory values**: Weight (kg/hd) and Value ($/hd) for each stock class (opening & closing)
- **Sales details**: Number sold, avg weight (kg/hd), price ($/kg) per stock class
- **Purchase details**: Number purchased, avg weight (kg/hd), price ($/kg) per stock class
- **Wool income** (sheep tab only): Wool sales value

Calculated outputs:
- Total kg liveweight produced
- Trading income (Sales - Purchases + Change in Inventory Value)

### Step 2: Expenses
Per species tab:
- **Direct expenses** (excl. GST):
  - Cattle: Herd health, Contractors, Transport & cartage, Selling costs
  - Sheep: Flock health, Contractors, Transport & cartage, Selling costs, Shearing & crutching
  - Goat: Herd health, Contractors, Transport & cartage, Selling costs, Shearing & crutching, Dairy costs
- **Supplement expenses**:
  - Home grown feed (tonnes, $/tonne)
  - Purchased feed (tonnes, $/tonne)
- **Multi-enterprise allocation**: If running multiple species, allocate supplement expenses by percentage

### Step 3: Labour & Overheads
- **Labour**:
  - Owner/operator allowance ($, full-time units)
  - Cost of family labour ($)
  - Salaried employees ($)
  - Casual labour ($/hr, hrs/wk, wks/yr)
  - Allocate % to each enterprise
- **Overheads** (total business):
  - Repairs & maintenance (sheds, yards, fences, land)
  - Repairs & maintenance (plant and equipment)
  - Depreciation
  - Admin expenses
  - Electricity and gas
  - Insurance
  - Pasture costs
  - Rates and rents
  - Fuel and oil
  - Allocate % to each enterprise (by DSE, labour, or income basis)

### Step 4: Results
Per species enterprise:
- **Income breakdown**: Total income, Direct expenses, Overheads, Labour costs
- **Total Cost of Production ($/kg)** — both liveweight and dressed weight
- **Income vs COP comparison** ($/kg)
- **Margin** ($/kg)
- **Industry average comparison** (benchmark bars)
- **Print/Save** functionality

### COP Calculation Logic
```
Total kg produced (lwt) = Sales kg - Purchase kg + Change in Inventory kg
Total kg produced (dwt) = Total kg produced (lwt) × Dressing %
Trading Income = Sales value - Purchase value + Change in Inventory value
Total COP ($) = Direct Expenses + Overheads (allocated) + Labour (allocated)
COP ($/kg lwt) = Total COP / Total kg produced (lwt)
COP ($/kg dwt) = Total COP / Total kg produced (dwt)
Income ($/kg) = Total Income / Total kg produced
Margin ($/kg) = Income - COP
```

### Stock Reconciliation Validation
Opening + Purchases + Natural Increase - Sales - Deaths = Closing

## COP Average/Benchmark Data (for industry comparison defaults)

### Beef (Australian averages)
- **Southern beef COP**: ~$1.75/kg lwt (MLA case study benchmark)
- **Northern beef COP**: ~$1.12/kg lwt (from case study; average ~$1.77/kg lwt income)
- **RCS FarmEye 2024-25 data**: Average beef COP $2.25/kg, Top 20% $1.82/kg (RCS Australia, Oct 2025)
- **Historical**: 1990s ~$0.50/kg; 2002-2014 ~$0.84/kg (top 20%) / $1.15/kg avg
- **ABARES survey data**: Referenced in MLA project reports (2015, 2017)

### Sheep/Lamb
- **Prime lamb COP**: ~$3.21/kg dwt (from case study)
- **RMS 2024/25**: Top 20% lamb COP ~37% of bottom 20%
- **Industry avg**: ~250-350 c/kg dwt (varies widely by region and season)

### Goat
- **Harvesting operation COP**: ~$0.56/kg dwt (from case study — very low due to zero overhead allocation)
- **Managed goat COP**: Higher, typically $1.50-2.50/kg dwt

### Dressing Percentages (defaults)
- Cattle: ~53% (varies 50-58%)
- Sheep/Lamb: ~46% (varies 42-50%)
- Goat: ~38% (varies 35-42%)

## New Tool Requirements (from tender)

### Must Have
1. ✅ Works across device types (responsive, mobile-first)
2. ✅ Online and offline functionality (service worker, localStorage)
3. ✅ Printable outputs (CSS print styles + PDF export)
4. ✅ Google Analytics capabilities
5. ✅ Scenario transfer from current tool (import existing scenarios)
6. ✅ Multiple scenario save/compare
7. ✅ Year-to-year comparison
8. ✅ Industry average comparison with updated benchmarks
9. ✅ Updated COP averages (cattle, sheep, goat)
10. ✅ New case studies (1 per species minimum)
11. ✅ Fact sheet for using the COP Calculator

### myMLA Integration (documented but not implemented)
- **SSO**: Auth0-based OAuth2/OIDC integration per ssodoc.mla.com.au
- **API**: Protected API access with client credentials flow
- **Account Registry**: Link user scenarios to myMLA account
- **Scopes**: openid profile email offline_access
- **Implementation**: Use Auth0 SDK, configure with MLA domain/clientId/clientSecret
- See: https://ssodoc.mla.com.au/

## New Case Studies (to create)

### 1. Southern Beef — "Riverina Mixed Enterprise"
Self-replacing Angus herd, 300 cows, controlled mating July calving, selling 420kg feeders into feeder market plus cast cows. Mixed with prime lamb (40% DSE). Realistic southern NSW numbers.

### 2. Prime Lamb — "Western Victoria Prime Lamb"
1,200 first-cross ewes (BL x Merino), terminal sire (White Suffolk), selling 22kg carcase lambs. Higher-input system with some supplementary feeding.

### 3. Goat — "Southwest Queensland Managed Goat Operation"
800 managed does, selling chevon and cull does. More realistic for managed (non-harvesting) operations with actual overhead allocation.

## Technical Architecture

### Frontend
- **Framework**: Vanilla HTML/CSS/JS (no build step for GitHub Pages simplicity)
- **Responsive**: CSS Grid/Flexbox, mobile-first
- **Offline**: Service Worker + IndexedDB for data persistence
- **Charts**: Chart.js for results visualisation
- **Print**: @media print CSS + window.print()
- **PDF**: jsPDF for PDF export of results
- **Analytics**: Google Analytics 4 (gtag.js)

### File Structure
```
mla-cop-tool/
├── index.html          # Landing page
├── app.html            # Main calculator SPA
├── css/
│   ├── main.css        # Core styles + MLA branding
│   └── print.css       # Print styles
├── js/
│   ├── app.js          # Main SPA router & state
│   ├── trading.js      # Step 1 logic
│   ├── expenses.js     # Step 2 logic
│   ├── labour.js       # Step 3 logic
│   ├── results.js      # Step 4 logic + charts
│   ├── storage.js      # IndexedDB/localStorage persistence
│   ├── service-worker.js # Offline support
│   ├── import.js       # Scenario import from old tool
│   └── analytics.js    # GA4 integration
├── assets/
│   └── mla_logo.png    # MLA logo
├── case-studies/
│   ├── southern-beef.html
│   ├── prime-lamb.html
│   └── goat.html
├── fact-sheet.html     # How to use COP Calculator
└── manifest.json      # PWA manifest
```

### Data Model
```json
{
  "scenarioName": "string",
  "lastModified": "ISO8601",
  "enterprises": {
    "cattle": { "enabled": true, "dsePercent": 55 },
    "sheep": { "enabled": true, "dsePercent": 45 },
    "goat": { "enabled": false, "dsePercent": 0 }
  },
  "cattle": {
    "stock": [
      { "class": "Cows", "ageBracket": ">2yr", "opening": 0, "closing": 0, "purchases": 0, "naturalIncrease": 0, "sales": 0, "deaths": 0, "weightOpen": 500, "valueOpen": 800, "weightClose": 500, "valueClose": 800, "salesWeight": 450, "salesPrice": 1.50, "purchWeight": 0, "purchPrice": 0 }
    ],
    "dressingPercent": 53,
    "directExpenses": { "herdHealth": 0, "contractors": 0, "transport": 0, "sellingCosts": 0 },
    "supplements": { "homeGrownTonnes": 0, "homeGrownPrice": 0, "purchasedTonnes": 0, "purchasedPrice": 0 },
    "supplementAllocation": 100
  },
  "sheep": {
    "stock": [...],
    "woolIncome": 0,
    "dressingPercent": 46,
    "directExpenses": { "flockHealth": 0, "contractors": 0, "transport": 0, "sellingCosts": 0, "shearingCrutching": 0 },
    "supplements": {...},
    "supplementAllocation": 100
  },
  "goat": {
    "stock": [...],
    "dressingPercent": 38,
    "directExpenses": { "herdHealth": 0, "contractors": 0, "transport": 0, "sellingCosts": 0, "shearingCrutching": 0, "dairyCosts": 0 },
    "supplements": {...},
    "supplementAllocation": 100
  },
  "labour": {
    "ownerOperator": 0, "familyLabour": 0, "salariedEmployee": 0,
    "casualRate": 35, "casualHrsPerWeek": 0, "casualWeeksPerYear": 0,
    "allocation": { "cattle": 0, "sheep": 0, "goat": 0 }
  },
  "overheads": {
    "repairsMaintLand": 0, "repairsMaintPlant": 0, "depreciation": 0,
    "adminExpenses": 0, "electricityGas": 0, "insurance": 0,
    "pastureCosts": 0, "ratesRents": 0, "fuelOil": 0,
    "allocationMethod": "dse", // or "labour" or "income"
    "allocation": { "cattle": 0, "sheep": 0, "goat": 0 }
  }
}
```

### GitHub Pages Deployment
- Host at: wine-claw.github.io/mini-apps/mla-cop-tool/
- Deploy via: git push to gh-pages branch
- Custom domain: none (use GitHub Pages default)