# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform for Board Certified Behavior Analysts (BCBAs) transitioning to independent practice. It features dashboards for six practice models, offering scoring, business fit analysis, and strategic guidance based on user experience and objectives. The platform aims to provide a comprehensive conversion funnel from an assessment to signup, with robust authentication, consistent design, and optimized content for discoverability and personalized recommendations.

## Recent Changes

### Quiz Conversion Funnel Optimization (Nov 2024)
- **UUID-Based Shareable Results**: Quiz results stored in quiz_results table with UUID primary keys for shareable URLs, enabling viral distribution via social media
- **Signup Gate**: Anonymous users see signup modal after AI processing before viewing results; authenticated users see completion modal immediately
- **Completion Modal**: "Your Roadmap is Ready!" screen with "View Roadmap" and "Share Results" CTAs, appears after successful auth
- **Share Functionality**: Copy link, Twitter, and LinkedIn sharing buttons in results header and dedicated share section
- **6-Slide Results Experience**: Expanded from 3 to 6 slides with BCBA-specific content (Welcome → Archetype → Action Steps → Objections → Timeline → CTA)
- **Public Results Model**: Quiz results publicly viewable via UUID for viral sharing; signup enforced during initial quiz completion flow. LocalStorage cleanup prevents bypass during quiz journey.
- **BCBA-Specific Messaging**: All CTA copy updated from generic "founders...internet businesses" to "630+ BCBAs building independent practices"
- **Urgency Messaging**: Date-based urgency ("If you start today, you could launch by [90 days from now]") in footer and timeline

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions

-   **Design:** Minimalist, Templates-page inspired design using Tailwind CSS with single accent yellow color (`#f8d481`) and Google Fonts (Inter). Typography: text-2xl (h1), text-base (h2), text-sm (body), no gradients, clean white cards with subtle gray borders.
-   **Dashboard Structure (Nov 2024):** Nested routing with sidebar layout (20% sidebar + 80% main content) inspired by ideabrowser.com. Sidebar shows profile card with avatar, practice model, completion %, tier badge, and Edit Profile button. Main content displays stacked sections: Practice Toolkit (top 3 model cards with personalized justifications), Workspace (embedded widgets), Learning Path, Quick Links.
    -   **Dashboard Workspace Optimization (Nov 2024):** Streamlined workspace section embeds MRRCalculator, CEUProgressWidget, and PracticeLaunchWidget directly without redundant wrapper cards. Eliminates duplicate titles/descriptions, maximizes functional value, and maintains clean templates aesthetic (no gradients, simple borders, subtle shadows).
    -   **Personalized Track Recommendations (Nov 2024):** Practice model cards display 2-3 personalized justifications explaining WHY each track was recommended based on quiz answers (e.g., "Perfect for your limited time availability", "Very low startup costs"). Uses generateTrackJustifications() to map quiz responses to track-specific benefits.
    -   **Compliance Accordion Widgets (Nov 2024):** ComplianceSystem (4 sections) and AuditDefenseToolkit (6 sections) use collapsed accordions with single-open-at-a-time logic to reduce visual overwhelm. Sections show only titles by default; click to expand preview bullets for locked content. Practice Launch Assistant extracted as standalone free widget.
    -   **CEU Tracker Preview Mode (Nov 2024):** CEUProgressWidget shows full preview with sample data (8/32 hours) when no certification cycle exists, with yellow disclaimer banner and "Get Started" CTA. Provides immediate value visualization before setup.
-   **Component Structure:** Features practice model-based dashboards, interactive scoring widgets, deep-dive analysis pages, and reusable navigation with feature-gating modals.
-   **Conversion Funnel:** Optimized signup flow - anonymous quiz → signup wall (email + password only) → auto-save quiz data → redirect to dashboard with pre-populated results. Zero duplicate questions, immediate value display.
-   **Content Gating:** Implements a 3-tier content gating strategy: `free` (business fit widgets), `preview` (core scoring summaries), and `premium` (deep-dive analysis).
-   **Locked Widget Preview:** Conversion-optimized paywall design showcasing value before locking, with empathetic CTAs and BCBA-specific language. Locked practice model cards show PAID badges and trigger upgrade modal.

### Technical Implementations

-   **Frontend:** React 19 with Vite 7, utilizing React Router DOM v7 for client-side routing with nested dashboard routes (/dashboard, /dashboard/profile).
-   **Authentication:** Supabase (Google SSO, email/password) with PKCE flow, robust Row-Level Security (RLS) across user data tables, and persistent session management.
-   **Data Management:** Static data from local JS files, with helper functions for efficient access and immutability. User data is managed via Supabase with RLS.
-   **State Management:** Primarily relies on React's built-in state.
-   **Intent Management:** Uses `localStorage` to track user's desired destination through the signup flow.
-   **Signup Flow (Nov 2024):** Optimized conversion funnel - quiz completion → minimal signup (email + password only) → auto-save quiz data to database → redirect to pre-populated dashboard. Eliminates duplicate questions and provides immediate time-to-value.

### Feature Specifications

-   **Practice Model Assessment (Nov 2024):** 8-question quiz at `/quiz` (NewQuizPage) capturing state, business stage, hours/week, budget, income goal, constraints, challenges, and experience level. Stores responses in `quiz_responses` table and calculates practice model scores (top 3 recommendations) saved to `track_scores` table. Anonymous users complete quiz, then hit signup wall before seeing results.
    -   **Quiz Conversion Funnel Optimization (Nov 2024):** Complete conversion funnel rebuild incorporating psychological triggers from startup coaching lead magnets. Phase 1 includes: quiz landing page (`/quiz/start`) with value props and visual journey, enhanced quiz UX with validating subtext and 17% starting progress bar, AI processing screen with animated checklist (`/quiz/processing`), archetype assignment system (Clinical Builder, Practice Scaler, Solo Specialist), slides-based results page (`/quiz/results`) with 3 core slides (empathy welcome, entrepreneurial snapshot, 5 priority action steps), persistent coral CTA (#FF6B58), contained quiz experience (no navbar), email capture gating before results access. Designed to speak BCBA language, address clinical objections (ethics, compliance, leaving stable job), and provide immediate value aligned with Build ABA's Three Cornerstone Skills and Three Client Acquisition Methods framework.
-   **Practice Command Center Dashboard (Nov 2024):** Nested routing dashboard at `/dashboard` with sidebar profile card and stacked content sections. Pre-populated with quiz results after signup, showing personalized practice model recommendations, progress tracking (30% for completing assessment), and conversion-optimized upgrade CTAs.
-   **Practice Model Analysis Dashboard:** Core feature with individual practice model dashboards and deep-dive analysis pages.
-   **LLM Optimization:** `/tools` directory is designed for LLM ranking with rich metadata and SEO enhancements.
-   **Template Library:** Filterable gallery (`/templates`) with professional templates, preview modals, and access control.
-   **Practice Launch Assistant:** A standalone free widget on the dashboard providing state-specific compliance checklists, affiliate partner recommendations, and progress tracking.
    -   **Database Schema:** Uses `compliance_content`, `practice_setup_profile`, and `affiliate_tracking` tables.
    -   **Key Features:** State auto-sync from assessment, true toggle logic for checklist steps, graceful empty states, freemium gating, and affiliate tracking.
    -   **Dashboard Display:** Appears as PracticeLaunchWidget card in Workspace section with "Free" badge, using clean bordered PreviewRow components and CTA to dedicated launch assistant page.
-   **Hierarchical Compliance System:** Two main systems:
    -   **Compliance Operating System:** 4 sections (Scope & Ethics, Client Agreements, HIPAA Kit, Records & Retention), entirely paid access with collapsed accordion interface.
    -   **Audit Defense Toolkit:** 6 sections (Payer & Credentialing, Medicaid Audit Prep, Clinical Documentation, Supervision Risk, Staff & RBT Compliance, Incident Response), entirely paid access with collapsed accordion interface.
    -   **UI Pattern:** Both use single-open-at-a-time accordions - sections show only titles + icons by default, click to expand clean bordered PreviewRow components for locked content.
    -   **Shared Components:** WorkspaceFeatureCard and PreviewRow components (in `src/components/dashboard/`) provide consistent card framing and clean row-based previews with CheckCircle2 icons across all workspace widgets.
    -   **Security:** Server-side RLS enforcement ensures content access based on user membership tier.
-   **CEU Tracker (Freemium Feature - Nov 2024):** Comprehensive continuing education tracking for BACB recertification compliance.
    -   **Database Schema:** Uses `certification_cycles`, `ceu_entries`, and `ceu_certificates` tables with full RLS.
    -   **Free Features:** Unlimited CEU entry tracking, automatic category classification (ethics, supervision, cultural responsiveness, general), progress dashboard with visual breakdowns, CSV export, renewal countdown, and completion status.
    -   **Premium Features:** Certificate vault with 7-year archive, one-click audit packet generation, OCR text extraction, multi-credential tracking, email deadline reminders.
    -   **UI Components:** Dashboard widget (CEUProgressWidget) shows summary progress, dedicated tracker page with full CRUD operations, modal-based add/edit flows.
    -   **Business Logic:** Automatic calculation of 32-hour requirement across 4 BACB categories (4h ethics, 3h supervision, 2h cultural responsiveness, 23h general), days-until-renewal tracking, missing category detection.
    -   **Integration:** Added to Dashboard sidebar, Header/Footer navigation, and featuresData.js under "Compliance & Business Foundation" category.

### Product Naming & Conversion Strategy (Nov 2024)

**Clear Over Clever Philosophy:**
All feature names prioritize clarity and professional trust over marketing polish. Category names are simple and descriptive; individual feature names use outcome-first language (what it does) to maximize conversion for BCBAs at varying experience levels.

**Core Terminology:**
- **"Practice Model"** (not "Track") - BCBAs already use this term for practice setup and service delivery models
- **"Assessment"** (not "Quiz" or "Finder") - Professional diagnostic tool positioning; highest conversion for B2B/coaching contexts (35-50% opt-in rate)

**5 Feature Categories (Clear & Simple):**
1. **Practice Model Assessment** - Addresses market uncertainty + financial instability (was "Discover Your Track")
2. **Practice Model Analysis** - Targets market uncertainty + operational overload (was "Track Intelligence Analysis")
3. **Launch Planning** - Speaks to financial instability + operational overload (was "Deep-Dive Analysis")
4. **Compliance & Business Foundation** - Addresses compliance exposure + financial instability
5. **Templates & Business Systems** - Reduces operational overload + isolation (was "Templates & Resources")

**25 Individual Features (Examples):**
- "3-Minute Practice Model Assessment" (was "Track Finder Quiz")
- "Live Market Demand Scorecard" (was "Real-Time Market Scoring")
- "Ethics & Lifestyle Fit Analyzer" (was "Business Fit Analysis")
- "Instant Practice Model Dashboard" (was "Quiz Results Dashboard")
- "Revenue Growth Model Matcher" (was "Framework Fit Analysis")
- "Compliance Armor Dashboard" (was "Compliance Operating System")
- "Audit Defense Command Vault" (was "Audit Defense Toolkit")
- "Client-Ready Document Vault" (was "Template Library")
- "90-Day Launch Command Plan" (was "90-Day Execution Roadmap")

**Naming Criteria:**
- Directly references 5 universal BCBA pain points (compliance 90%, financial 85%, operational 80%, market uncertainty 80%, isolation 75%)
- Appeals to all experience levels: new BCBAs (clarity/guardrails), mid-career (scale/automation), veterans (de-risking/saleability)
- Speaks equally to all 6 practice models (Medicaid, Private Pay, Insurance, Consultation, Training, Assessments)
- Differentiates from generic business coaching by emphasizing BACB-specific compliance, revenue proof, and done-for-you execution assets
- Balances professional clarity with conversion effectiveness; category names stay simple while individual features can be more descriptive

## External Dependencies

### Frontend Libraries

-   `react`
-   `react-dom`
-   `react-router-dom`
-   `vite`
-   `@vitejs/plugin-react`
-   `tailwindcss`
-   `postcss`
-   `autoprefixer`

### Third-Party Services

-   **Supabase:** For authentication (Google SSO, email/password) and PostgreSQL database.
-   **Google Fonts API:** For the "Inter" font family.