# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform for Board Certified Behavior Analysts (BCBAs) transitioning to independent practice. It features dashboards for six revenue tracks, offering scoring, business fit analysis, and strategic guidance based on user experience and objectives. The platform aims to provide a comprehensive conversion funnel from a quiz to signup, with robust authentication, consistent design, and optimized content for discoverability and personalized recommendations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions

-   **Design:** Minimalist, Skool-inspired design using Tailwind CSS with a single accent yellow color (`#f8d481`) and Google Fonts (Inter).
-   **Component Structure:** Features track-based dashboards, interactive scoring widgets, deep-dive analysis pages, and reusable navigation with feature-gating modals.
-   **Conversion Funnel:** Integrates a Track Finder Quiz with an optimized signup flow, leading to a personalized dashboard displaying quiz results and recommendations.
-   **Content Gating:** Implements a 3-tier content gating strategy: `free` (business fit widgets), `preview` (core scoring summaries), and `premium` (deep-dive analysis).
-   **Locked Widget Preview:** Conversion-optimized paywall design showcasing value before locking, with empathetic CTAs and BCBA-specific language.

### Technical Implementations

-   **Frontend:** React 19 with Vite 7, utilizing React Router DOM v7 for client-side routing.
-   **Authentication:** Supabase (Google SSO, email/password) with PKCE flow, robust Row-Level Security (RLS) across user data tables, and persistent session management.
-   **Data Management:** Static data from local JS files, with helper functions for efficient access and immutability. User data is managed via Supabase with RLS.
-   **State Management:** Primarily relies on React's built-in state.
-   **Intent Management:** Uses `localStorage` to track user's desired destination through the signup flow.

### Feature Specifications

-   **Track Intelligence Dashboard:** Core feature with individual track dashboards and deep-dive analysis pages.
-   **LLM Optimization:** `/tools` directory is designed for LLM ranking with rich metadata and SEO enhancements.
-   **Template Library:** Filterable gallery (`/templates`) with professional templates, preview modals, and access control.
-   **Practice Launch Assistant:** A freemium feature providing state-specific compliance checklists, affiliate partner recommendations, and progress tracking.
    -   **Database Schema:** Uses `compliance_content`, `practice_setup_profile`, and `affiliate_tracking` tables.
    -   **Key Features:** State auto-sync from quiz, true toggle logic for checklist steps, graceful empty states, freemium gating, and affiliate tracking.
-   **Hierarchical Compliance System:** Two main systems:
    -   **Compliance Operating System:** 5 sections (Practice Launch, Scope & Ethics, Client Agreements, HIPAA Kit, Records & Retention), with mixed free/paid access.
    -   **Audit Defense Toolkit:** 6 sections (Payer & Credentialing, Medicaid Audit Prep, Clinical Documentation, Supervision Risk, Staff & RBT Compliance, Incident Response), entirely paid access.
    -   **Security:** Server-side RLS enforcement ensures content access based on user membership tier.

### Product Naming & Conversion Strategy (Nov 2024)

**Outcome-First Naming Philosophy:**
All feature names use outcome-first language (what it does) instead of feature-first language (what it is) to maximize conversion for BCBAs at varying experience levels and life situations.

**5 Feature Categories (Productized Names):**
1. **Market Certainty & Revenue Rescue Center** - Addresses market uncertainty + financial instability (was "Discover Your Track")
2. **Market Intelligence Automation Vault** - Targets market uncertainty + operational overload (was "Track Intelligence Analysis")
3. **Cashflow-Locked Launch Playbooks** - Speaks to financial instability + operational overload (was "Deep-Dive Analysis")
4. **Compliance & Cashflow Shield Suite** - Addresses compliance exposure + financial instability (was "Business Foundation")
5. **Peer-Tested Systems & Templates** - Reduces operational overload + isolation (was "Templates & Resources")

**25 Individual Features (Examples):**
- "3-Minute Practice Match Quiz" (was "Track Finder Quiz")
- "Live Market Demand Scorecard" (was "Real-Time Market Scoring")
- "Ethics & Lifestyle Fit Analyzer" (was "Business Fit Analysis")
- "Instant Track Action Dashboard" (was "Quiz Results Dashboard")
- "Revenue Growth Model Matcher" (was "Framework Fit Analysis")
- "Compliance Armor Dashboard" (was "Compliance Operating System")
- "Audit Defense Command Vault" (was "Audit Defense Toolkit")
- "Client-Ready Document Vault" (was "Template Library")
- "90-Day Launch Command Plan" (was "90-Day Execution Roadmap")

**Naming Criteria:**
- Directly references 5 universal BCBA pain points (compliance 90%, financial 85%, operational 80%, market uncertainty 80%, isolation 75%)
- Appeals to all experience levels: new BCBAs (clarity/guardrails), mid-career (scale/automation), veterans (de-risking/saleability)
- Speaks equally to all 6 revenue tracks (Medicaid, Private Pay, Insurance, Consultation, Training, Assessments)
- Differentiates from generic business coaching by emphasizing BACB-specific compliance, revenue proof, and done-for-you execution assets
- Premium sound ("Vault", "Command", "Shield", "Arsenal") vs. generic tools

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