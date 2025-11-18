# BUILD ABA FINAL TRACK DASHBOARD STRUCTURE

## Complete Widget & Section Inventory

**Last Updated:** October 19, 2025  
**Status:** Ready for Implementation

---

## ðŸŽ¯ DASHBOARD ARCHITECTURE OVERVIEW

### URL Structure

```
/tracks/[track-slug]                          â†’ Main dashboard
/tracks/[track-slug]/[widget-name]            â†’ Individual widget pages
```

### Track Slugs

1. `parent-coaching` (PC) - Non-Clinical
2. `educator-pd` (EDU) - Non-Clinical
3. `obm-consulting` (OBM) - Non-Clinical
4. `therapy` (TH) - Clinical âš ï¸
5. `supervision` (SUP) - Clinical âš ï¸
6. `assessment` (AS) - Clinical âš ï¸

---

## ðŸ“Š COMPLETE WIDGET INVENTORY

### SECTION 1: CORE WIDGETS (4 widgets)

**Purpose:** Primary scoring metrics visible on dashboard  
**Behavior:** Pop-up preview â†’ "View detailed analysis" â†’ Full page  
**IdeaBrowser Equivalent:** Opportunity, Problem, Feasibility, Why Now

| #   | Widget Name              | Score Range | What It Measures                                                                                  | URL Slug            |
| --- | ------------------------ | ----------- | ------------------------------------------------------------------------------------------------- | ------------------- |
| 1   | **Market Demand**        | 1-10        | How hungry is the market for this track? Industry size, growth rate, BCBA search volume           | `/market-demand`    |
| 2   | **Pain Point Intensity** | 1-10        | How desperate are people for this solution? Urgency, willingness to pay, consequences of inaction | `/pain-intensity`   |
| 3   | **Launch Readiness**     | 1-10        | How quickly can you start earning? Setup time, capital required, technical complexity             | `/launch-readiness` |
| 4   | **Market Timing**        | 1-10        | Why is now the perfect moment? Industry trends, regulatory changes, market shifts                 | `/market-timing`    |

---

### SECTION 2: BUSINESS FIT SIDEBAR (4 widgets)

**Purpose:** Practical implementation metrics  
**Behavior:** Pop-up only (no full page click-through)  
**IdeaBrowser Equivalent:** Revenue Potential, Execution Difficulty, Go-To-Market

| #   | Widget Name            | Display Format | What It Shows                                         | Notes                                                |
| --- | ---------------------- | -------------- | ----------------------------------------------------- | ---------------------------------------------------- |
| 5   | **Revenue Potential**  | $$$ + Range    | Annual income potential ($75K-$200K/year format)      | Pop-up with calculation breakdown                    |
| 6   | **Setup Complexity**   | 1-10           | Capital needed, time to first client, technical setup | Pop-up with timeline estimate                        |
| 7   | **Client Acquisition** | 1-10           | Ease of finding clients, CAC, sales cycle length      | Pop-up with channel breakdown                        |
| 8   | **Compliance Risk**    | 1-10 âš–ï¸     | BACB ethics, HIPAA, insurance, state licensing        | **BUILD ABA SPECIFIC** - Pop-up with decline scripts |

---

### SECTION 3: DEEP-DIVE PAGES (Full Standalone Pages)

**Purpose:** Comprehensive analysis and implementation guides  
**Behavior:** Click-through from dashboard â†’ Full page with multiple sections  
**IdeaBrowser Equivalent:** Various analysis pages

| #   | Page Name             | Purpose                         | What It Contains                                                        | URL Slug             | Status                    |
| --- | --------------------- | ------------------------------- | ----------------------------------------------------------------------- | -------------------- | ------------------------- |
| 9   | **Value Ladder**      | 5-tier monetization strategy    | Lead magnet â†’ Tripwire â†’ Core â†’ High-ticket â†’ Recurring/Backend | `/value-ladder`      | âœ… Built                 |
| 10  | **Launch Roadmap**    | 0-18 month implementation plan  | Phases, milestones, 90-day guarantee sync                               | `/launch-roadmap`    | âœ… Built                 |
| 11  | **Market Gaps**       | Underserved segments            | 5-10 niches with profitability ratings                                  | `/market-gaps`       | âœ… Built                 |
| 12  | **Community Signals** | Where ideal clients congregate  | Reddit, Facebook, YouTube, LinkedIn breakdown                           | `/community-signals` | âœ… Built                 |
| 13  | **Money Models**      | Hormozi framework application   | Attraction â†’ Upsell â†’ Downsell â†’ Continuity + MRR calculator      | `/money-models`      | âœ… Built                 |
| 14  | **BCBA Fit Check**    | Personalized track matching     | Skills, capital, time, goals assessment                                 | `/founder-fit`       | âš ï¸ Needs Wrapifai quiz |
| 15  | **Value Equation**    | Hormozi 4-component analysis    | Dream Outcome, Likelihood, Time Delay, Effort & Sacrifice               | `/value-equation`    | ðŸ”² To build             |
| 16  | **Market Matrix**     | 2x2 positioning framework       | Uniqueness vs Value quadrants                                           | `/market-matrix`     | ðŸ”² To build             |
| 17  | **ACP Framework**     | Audience-Community-Product      | Acquisition, Churn, Pricing breakdown                                   | `/acp-framework`     | ðŸ”² To build             |
| 18  | **Dream 100**         | Referral partner strategy       | Top 100 referral sources by track                                       | `/dream-100`         | ðŸ”² To build             |
| 19  | **Execution Plan**    | Detailed implementation roadmap | Week-by-week action plan with templates                                 | `/execution-plan`    | ðŸ”² To build             |
| 20  | **Proof Signals**     | Market validation evidence      | Search trends, competition analysis, success stories                    | `/proof-signals`     | ðŸ”² To build             |

---

## ðŸ†• WIDGETS WE DISCUSSED BUT HAVEN'T BUILT YET

### Missing from Current Structure:

#### **1. Money Models Widget** ðŸ”¥

- **Status:** FULLY DISCUSSED in multiple chats but not in current widget collection
- **Purpose:** Apply Hormozi's $100M money models framework to each BCBA track
- **Content:**
  - Attraction mechanisms (how to get attention)
  - Upsell strategies (increase transaction size)
  - Downsell tactics (recover lost sales)
  - Continuity models (recurring revenue)
  - Skool-specific implementation
- **Page Structure:** Hero â†’ Challenge (5 problems) â†’ Solution â†’ Recommended Stack â†’ Math/ROI â†’ Metrics â†’ Getting Started â†’ Why Skool â†’ Real Talk â†’ CTA
- **Implementation:** Full page with interactive calculator
- **Priority:** HIGH - This is a major differentiator

#### **2. Value Equation Widget** ðŸ“

- **Status:** Mentioned in IdeaBrowser analysis but not built
- **Purpose:** Break down Hormozi's Value Equation for each track
- **Formula:** Value = (Dream Outcome Ã— Perceived Likelihood) / (Time Delay Ã— Effort & Sacrifice)
- **Content:** Score each component 1-10, show how to improve value
- **Priority:** MEDIUM

#### **3. Market Matrix Widget** ðŸŽ¯

- **Status:** Referenced but not detailed
- **Purpose:** Position each track on Uniqueness vs Value 2x2 grid
- **Content:** Quadrant analysis, competitive positioning
- **Priority:** MEDIUM

#### **4. ACP Framework Widget** ðŸ“Š

- **Status:** Mentioned in IdeaBrowser comparison
- **Purpose:** Greg Isenberg's Acquisition, Churn, Pricing framework
- **Content:**
  - How to acquire customers (CAC, channels)
  - How to reduce churn (retention tactics)
  - How to optimize pricing (value-based)
- **Priority:** MEDIUM

#### **5. Dream 100 Widget** ðŸŽª

- **Status:** Referenced in referral strategy discussions
- **Purpose:** Chet Holmes strategy - identify top 100 referral partners
- **Content:**
  - List of ideal referral sources by track
  - Outreach scripts
  - Partnership pitch templates
- **Priority:** MEDIUM-HIGH

#### **6. Execution Plan / Proof Signals** ðŸ“‹

- **Status:** Mentioned as separate from Launch Roadmap
- **Purpose:** More granular implementation steps
- **Content:** Week-by-week tasks, templates, checklists
- **Priority:** MEDIUM

#### **7. Skool Integration Module** ðŸ«

- **Status:** Extensively discussed in project knowledge
- **Purpose:** How to use Skool as operating system for each track
- **Content:**
  - Free tier funnel design
  - Community engagement tactics
  - MRR model integration
  - Course structure templates
- **Where to add:** Could be standalone widget OR integrated into Money Models
- **Priority:** HIGH (especially for non-clinical tracks)

---

## ðŸ“‹ RECOMMENDED FINAL WIDGET LIST

### Option A: Essential Only (12 widgets)

**For faster launch, focus on highest-value widgets:**

**Core Scoring (4):**

1. Market Demand
2. Pain Point Intensity
3. Launch Readiness
4. Market Timing

**Business Fit (4):** 5. Revenue Potential 6. Setup Complexity 7. Client Acquisition 8. Compliance Risk

**Deep-Dives (4):** 9. Value Ladder 10. Launch Roadmap 11. Market Gaps 12. Community Signals

---

### Option B: Comprehensive (16 widgets) â­ **RECOMMENDED**

**Balanced approach with key differentiators:**

**Core Scoring (4):** [Same as above]

**Business Fit (4):** [Same as above]

**Deep-Dives (8):** 9. Value Ladder 10. Launch Roadmap 11. Market Gaps 12. Community Signals 13. **Money Models** ðŸ”¥ 14. BCBA Fit Check 15. Dream 100 16. Execution Plan

---

### Option C: Maximum (20 widgets)

**Full IdeaBrowser replication + Build ABA exclusives:**

All 16 from Option B PLUS: 17. Value Equation 18. Market Matrix 19. ACP Framework 20. Proof Signals

---

## ðŸ”¥ PRIORITY RANKING FOR BUILD

### Phase 1: Core Foundation (DONE âœ…)

- [x] Market Demand
- [x] Pain Point Intensity
- [x] Launch Readiness
- [x] Market Timing
- [x] Revenue Potential
- [x] Setup Complexity
- [x] Client Acquisition
- [x] Compliance Risk
- [x] Value Ladder
- [x] Launch Roadmap
- [x] Market Gaps
- [x] Community Signals

### Phase 2: Critical Differentiators (DO NEXT ðŸ”¥)

- [ ] **Money Models** â† START HERE
- [ ] Dream 100
- [ ] BCBA Fit Check (Wrapifai quiz)

### Phase 3: Enhancement (NICE TO HAVE)

- [ ] Execution Plan (more granular than Launch Roadmap)
- [ ] Proof Signals
- [ ] Value Equation
- [ ] Market Matrix
- [ ] ACP Framework

---

## ðŸ’¡ WHAT MAKES MONEY MODELS CRITICAL

From our previous discussions, Money Models should be Priority #1 for Phase 2 because:

1. **Hormozi Credibility:** Alex Hormozi co-owns Skool and just broke a world record with his "$100M Money Models" book. His framework is THE framework for Skool communities.

2. **Revenue Maximization:** It's not just about getting clientsâ€”it's about maximizing revenue per client through strategic sequencing (Attraction â†’ Upsell â†’ Downsell â†’ Continuity).

3. **Skool Integration:** Since Build ABA teaches BCBAs to use Skool as their operating system, Money Models shows them exactly HOW to structure their community for maximum MRR.

4. **Competitive Differentiation:** No other BCBA platform is teaching Hormozi's frameworks. This positions Build ABA as the sophisticated, business-first choice.

5. **Member Stickiness:** BCBAs who implement Money Models will see 2-3x revenue increases, making them lifetime Build ABA advocates.

---

## ðŸ“ ADDITIONAL COMPONENTS (NOT WIDGETS)

### Supporting Elements:

- **Compliance Guide** (per track) - Full BACB ethics breakdown + decline scripts
- **Template Library** (per track) - Service agreements, intake forms, email scripts
- **90-Day Program Integration** - How dashboard syncs with Skool program
- **Lead Magnet Examples** (per track) - What BCBAs give their clients to generate leads
- **First Client Scripts** - Consultation, onboarding, delivery templates

### Where these live:

- **Free tier:** Previews/teasers
- **Starter tier:** Full access to templates
- **Pro tier:** Custom implementation + AI copilot

---

## ðŸŽ¨ FRAMER CMS STRUCTURE

### Collection 1: `Tracks`

**Purpose:** Main track metadata

**Fields:**

- `trackName` (text)
- `trackSlug` (slug)
- `trackCode` (text) - PC, EDU, OBM, TH, SUP, AS
- `isClinical` (boolean)
- `shortDescription` (text)
- `longDescription` (rich text)
- `heroImage` (image)
- `marketDemandScore` (number 1-10)
- `painIntensityScore` (number 1-10)
- `launchReadinessScore` (number 1-10)
- `marketTimingScore` (number 1-10)
- `revenueMin` (number)
- `revenueMax` (number)
- `setupComplexity` (number 1-10)
- `clientAcquisition` (number 1-10)
- `complianceRisk` (number 1-10)
- `overallFitScore` (number 1-10)

### Collection 2: `WidgetContent`

**Purpose:** Full page content for each deep-dive widget

**Fields:**

- `trackCode` (reference to Tracks)
- `widgetType` (option set) - valueLadder, launchRoadmap, marketGaps, etc.
- `fullPageContent` (rich text)
- `lastUpdated` (date)

### Collection 3: `CommunitySignals` (Already exists in project knowledge)

**Purpose:** Community data for Community Signals widget

### Collection 4: `MoneyModels` (NEW - NEED TO CREATE)

**Purpose:** Hormozi framework application per track

**Fields:**

- `trackCode` (reference to Tracks)
- `attractionMechanisms` (rich text)
- `upsellStrategies` (rich text)
- `downsellTactics` (rich text)
- `continuityModels` (rich text)
- `recommendedStack` (rich text)
- `mrrCalculator` (embed code)
- `successMetrics` (rich text)
- `skoolIntegration` (rich text)

---

## âœ… FINAL RECOMMENDATION

**Build these 16 widgets in this order:**

### Already Built (12):

1-12. [All Phase 1 widgets listed above]

### Build Next (4):

13. **Money Models** â† START HERE (1-2 weeks)
14. **Dream 100** (3-4 days)
15. **BCBA Fit Check** (1 week with Wrapifai)
16. **Execution Plan** (3-4 days)

This gives you a **comprehensive, differentiated dashboard** that covers:

- âœ… Market opportunity analysis (Widgets 1-4)
- âœ… Business fit assessment (Widgets 5-8)
- âœ… Implementation roadmap (Widgets 9-10, 16)
- âœ… Market intelligence (Widgets 11-12)
- âœ… Revenue optimization (Widget 13) ðŸ”¥
- âœ… Referral strategy (Widget 14)
- âœ… Personalization (Widget 15)

---

## ðŸš€ NEXT STEPS

1. **Review this structure** - Confirm you agree with the 16-widget approach
2. **Build Money Models widget** - I'll create complete copy + structure
3. **Design Money Models page** - Following IdeaBrowser format you shared
4. **Create Framer CMS fields** - For Money Models collection
5. **Build remaining 3 widgets** - Dream 100, BCBA Fit Check, Execution Plan
6. **Launch Phase 2** - 16-widget dashboard goes live

Want me to start building the Money Models widget now?
