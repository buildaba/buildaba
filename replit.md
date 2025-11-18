# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to support Board Certified Behavior Analysts (BCBAs) in their transition to independent practice. It provides comprehensive tools, including dashboards for six practice models, a business fit analysis, scoring, and strategic guidance tailored to a user's experience and objectives. The platform aims to facilitate a seamless conversion funnel from initial assessment to signup, featuring robust authentication, a consistent design, and optimized content for discoverability and personalized recommendations. Its core ambition is to provide BCBAs with the resources to build, plan, and scale their independent practices, addressing key pain points such as compliance, financial instability, operational overload, market uncertainty, and professional isolation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions

The design is minimalist, inspired by templates, using Tailwind CSS with a single accent yellow color (`#f8d481`) and Google Fonts (Inter). It features clean typography, white cards with subtle gray borders, and avoids gradients. The dashboard utilizes a nested routing structure with a sidebar (20%) and main content area (80%), inspired by ideabrowser.com. The sidebar includes a profile card displaying avatar, practice model, completion percentage, tier badge, and an 'Edit Profile' button. The main content is organized into stacked sections: Practice Toolkit, Workspace (with embedded widgets), Learning Path, and Quick Links. Personalized track recommendations include 2-3 justifications based on quiz answers. Compliance and audit toolkits use collapsed accordions for content organization, reducing visual clutter. A CEU Tracker preview mode offers immediate value visualization.

### Technical Implementations

The frontend is built with React 19, Vite 7, and React Router DOM v7 for client-side routing. Authentication is handled by Supabase, utilizing Google SSO and email/password, with PKCE flow and robust Row-Level Security (RLS) for data protection and persistent session management. Data primarily uses static local JS files and Supabase for user-specific data. State management relies on React's built-in capabilities. 

**Signup Flow (Quiz Context - Nov 14, 2025):** 
1. Anonymous quiz completion creates `quiz_results` record with UUID stored as `pendingQuizResultId` in localStorage
2. SignupModal appears with conversion-optimized UI: progress bar (92-100%), positioned as "final step to unlock roadmap"
3. Progress bar animates from 92% → 95% (email filled) → 97% (password) → 99% (confirmed) → 100% (submitting)
4. After successful signup, quiz data saved to `quiz_responses` and `track_scores` tables
5. User redirected to `/quiz/results/{uuid}` (Results Slides) - NOT dashboard
6. QuizResultsSlides displays 6-slide personalized roadmap with dashboard CTA at end
7. `pendingQuizResultId` cleared only after successful results page load

**Critical Bug Fixes (Nov 14-15, 2025):**
- QuizResultsSlides now safely handles null `archetype_id` by recomputing via `assignArchetype(answers)` instead of crashing on `.toUpperCase()`
- SignupModal no longer calls `onClose()` for quiz signups, preserving `pendingQuizResultId` until navigation completes
- Results page clears `pendingQuizResultId` after successful load to prevent stale data
- QuizAILoadingPage now uses optional chaining (`archetypeResult?.archetypeId`) to prevent crash when archetype assignment returns null
- Fixed question index mapping in `assignArchetype()`, `getQuizSummary()`, `QuizResultsSlides.jsx`, and `SignupModal.jsx` after adding 3 qualifier questions (Q0-Q2) that shifted all subsequent question indices
- Added Array.isArray() guards to prevent ".map is not a function" errors on constraints/challenges fields
- SignupModal now correctly maps quiz answers to database fields using shifted indices (Nov 15)

**Database Schema Cleanup (Nov 15, 2025):**
- Removed 4 unused tables that were never referenced in the codebase:
  - `ceu_certificates` (CEU certificate storage - feature not implemented)
  - `profile_specializations` (BCBA specializations - never queried)
  - `profile_preferences` (revenue goals, time availability - never used)
  - `profile_constraints` (constraint tracking - never queried)
- Migration 008 includes verification queries to confirm successful cleanup and check RLS policy coverage
- Active database tables: `profiles`, `memberships`, `quiz_responses`, `quiz_results`, `track_scores`, `progress_states`, `certification_cycles`, `ceu_entries`, `compliance_content`, `practice_setup_profile`, `affiliate_tracking`, `user_activity`

**Scoring System Refactor (Nov 15, 2025):**
- Replaced complex strategic scoring system with simple, reliable lookup-table scoring (`src/utils/simpleScoring.js`)
- Strategic scoring crashed when reading persisted data from database due to nested metadata expectations
- New simple scorer uses flat quiz fields from `quiz_responses` table (buyer_preference, delivery_style, hours, budget, etc.)
- Core functions:
  - `normalizeQuizAnswers(answersArray)` - Extracts quiz fields from database format into flat object
  - `calculatePracticeModelRecommendations(answersArray)` - Returns top 3 practice models using direct lookup tables
- Data persistence fixes in `saveToUserProfile()`:
  - `getValue()` helper now handles all primitive types: arrays, strings, numbers, booleans
  - Prevents null overwrites - only saves track_scores when ≥3 recommendations exist
  - Correctly preserves multi-select answers (constraints, challenges arrays)
  - Saves complete `allTracks` array to `scores.allTracks` for dashboard sync
  - Uses nullish coalescing (`??`) to safely handle null/undefined scores
- Dashboard sync: Quiz results and dashboard now show identical recommendations in same order
- Strategic scoring code remains in codebase but is no longer used
- MatchFactors temporarily removed from UI (simple scorer doesn't generate them yet)

**Dashboard Architecture Simplification (Nov 15, 2025):**
- **Design Decision:** Track recommendations live ONLY on quiz results page (`/quiz/results/{uuid}`), not duplicated on dashboard
- **Rationale:** Reduce sync complexity, keep dashboard focused on practical tools vs. repeating quiz analysis
- **Dashboard Layout (final - Nov 15 evening):**
  - **Row 1:** Practice Launch Toolkit Preview (2/3 width) + Foundations Course card (1/3 width)
  - **Row 2:** Premium Features grid (CEU Tracker, Compliance OS, Audit Defense) - 3 columns
  - **Row 3:** 6-Month Learning Path - 3 columns (Month 1-6 courses)
  - **Row 4:** Quick Links - 4 columns (Templates, Practice Models, Community, Profile)
- **Toolkit Split (Nov 15 late evening):**
  - Dashboard shows compact ToolkitPreviewCard (progress, next 2-3 steps, CTA)
  - Full toolkit moved to dedicated `/toolkit` page (unlimited vertical space for all accordions)
  - Eliminates vertical scroll UX issue on dashboard while preserving full toolkit functionality
- **Component Renames:** PracticeLaunchWidget → PracticeLaunchToolkit (Nov 15)
- **Removed Features:** Revenue Potential Calculator (trust risk - speculative numbers could damage authority)
- **Sidebar Updates:** Removed practice model display (no longer duplicated), kept profile completion %, tier badge, edit profile button
- **Code Cleanup:** Removed unused components (PracticeModelCard, WorkspaceCard, MRRCalculator), removed dead imports/state (trackJustifications, generateTrackJustifications, getQuizResponses), kept only actively used icons (ChevronRight, Lock still used in QuickLink/CourseCard components)
- **Layout Optimization (Nov 15 late evening):** Reorganized dashboard into 4 compact rows (toolkit+foundations, premium features, learning path, quick links) to eliminate dead space and create balanced grid layout
- **Dashboard Data Loading Fix (Nov 18, 2025):** Removed quiz data fetching from DashboardHome - dashboard no longer tries to load quiz_responses/track_scores, eliminating 400/409 errors and infinite loading states

**Exit Intent Popup Optimization (Nov 18, 2025):**
- Fixed broken signup flow - popup was linking to non-existent `/quiz/signup?intent=toolkit` route
- Now uses standard SignupModal component (same as everywhere else in app)
- Conversion-optimized copy: "22 actionable steps across 5 essential categories" with social proof and urgency
- Streamlined flow: Popup → SignupModal → Dashboard (toolkit ready), no quiz required
- Technical: Sets `signup_intent='toolkit'` in localStorage, SignupModal detects and redirects to dashboard, skipping quiz flow entirely

**Navigation Bar Optimization (Nov 18, 2025):**
- **Goal:** Drive signups, demonstrate immediate value, and optimize conversion to paid memberships
- **Anonymous Users:** Features | Tools | Templates | Pricing with "Start Free Assessment" as primary CTA (drives quiz signups)
- **Free Users:** Dashboard | Tools | Templates with prominent "Upgrade" button and simplified dropdown (Account Settings, Sign Out)
- **Paid Users:** Dashboard | Community (Skool link) | Tools | Templates with "Premium" badge and dropdown (Account Settings, Billing & Membership, Sign Out)
- **Key Changes:**
  - Removed Skool links (Community, Classroom, Calendar) from main nav for anonymous/free users - only visible to paid members
  - Removed Dashboard button duplication (was in both nav and dropdown)
  - Changed anonymous CTA from "Membership" to "Start Free Assessment" to drive quiz conversion
  - Made upgrade path prominent for free users (visible button vs. hidden in dropdown)
  - Simplified user dropdown to account management only (no feature navigation)
  - Created `/settings` placeholder page for account management
  - Mobile navigation mirrors desktop structure for all user states
- **Conversion Flow:** Anonymous → Quiz CTA → Signup → Dashboard (value) → Upgrade (monetization) → Community (retention)

**Homepage Redesign & Content Gating (Nov 18, 2025):**
- **Design Strategy:** Follows IdeaBrowser's proven freemium model - quality over quantity, strategic gating to drive signups and conversions
- **Simplified Homepage Layout (final):**
  1. **Hero:** Quiz CTA with 3-point value prop (decide, launch, scale), hero image, free/instant/3-min badges
  2. **Practice Model Database:** Unified 6-card grid (removed separate Featured Demo section for cleaner layout)
  3. **Practice Launch Toolkit Teaser:** 5-category preview with free signup gate
  4. **Template Library Preview:** 6 featured templates with premium upgrade gates
  5. **Premium Features:** 3 cards (Compliance OS, Audit Defense, Advanced CEU) with premium upgrade gates
- **Content Gating Hierarchy:**
  - **FREE (signup required):** Parent Coaching dashboard, Practice Launch Toolkit (22 steps across 5 categories)
  - **PAID (premium upgrade):** Other 5 practice model dashboards, Templates (100+ downloads), Compliance OS, Audit Defense Toolkit, Advanced CEU features
- **Auth Implementation:**
  - TrackDashboard checks `isFreeTrack = trackSlug === 'parent-coaching'`
  - Parent Coaching: Free signup gate for anonymous users, full access after signup
  - Other tracks: Premium upgrade gate (redirects to /pricing) for both anonymous and free tier users
  - Premium tier users: Full access to all 6 practice models
- **Standardized CTAs:** All buttons use subtle bordered style (border-gray-200, hover:bg-gray-50) for consistency:
  - Parent Coaching: "Sign Up to View" (free signup)
  - Other 5 models: "Upgrade to Premium" (paid)
  - Toolkit: "Sign Up to Access" (free signup)
  - Templates: "Upgrade to Premium" (paid)
  - Premium features: "Upgrade to Premium" (paid)
- **Signup Context Tracking:** SignupModal receives context strings ('models', 'toolkit') for analytics and messaging

### Feature Specifications

Key features include an 8-question Practice Model Assessment at `/quiz` which captures user data, stores responses, and recommends top 3 practice models. This assessment is part of an optimized conversion funnel, incorporating a quiz landing page, enhanced UX, an AI processing screen, archetype assignment, and a slides-based results page. The Practice Command Center Dashboard (`/dashboard`) provides a personalized experience based on quiz results. Core functionalities include Practice Model Analysis, an LLM-optimized `/tools` directory, and a filterable Template Library (`/templates`). The Practice Launch Toolkit is the primary free value driver on the dashboard, offering state-specific compliance checklists and affiliate recommendations across 5 essential setup categories (LLC Formation, Business Banking, Insurance Coverage, BCBA Licensing, Telehealth Setup). The platform also includes a Hierarchical Compliance System (Compliance Operating System and Audit Defense Toolkit) with paid access, and a Freemium CEU Tracker for BACB recertification compliance, offering both free tracking features and premium services like certificate vaults and audit packet generation. Product and feature naming prioritize clarity and professional trust, using terms like "Practice Model" and "Assessment" to resonate with BCBAs.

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

-   **Supabase:** Used for authentication (Google SSO, email/password) and as the PostgreSQL database.
-   **Google Fonts API:** Utilized for the "Inter" font family.