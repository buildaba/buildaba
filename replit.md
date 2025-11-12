# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to assist Board Certified Behavior Analysts (BCBAs) in transitioning to independent practice. It offers comprehensive dashboards for six revenue tracks (three non-clinical, three clinical), providing detailed scoring, business fit analysis, and strategic tools. The platform enables users to explore business models, assess market opportunities, and receive personalized guidance based on their experience and objectives. The goal is to provide a comprehensive conversion funnel from quiz to signup, with robust authentication, consistent design, and optimized content for discoverability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 19 with Vite 7 for development and build.
- React Router DOM v7 for client-side routing.

**Styling Approach:**
- Tailwind CSS v3 for utility-first styling.
- Minimal, Skool-inspired design with a single accent yellow color (#f8d481).
- Uses Google Fonts (Inter) for typography.

**Component Structure:**
- Track-based dashboard system with six distinct revenue tracks.
- Interactive scoring widgets and deep-dive analysis pages.
- Reusable navigation dropdown system with feature-gating modals (SignupModal, UpgradeModal).

**Data Management:**
- Static data from `src/data/tracksData.js` and `src/data/widgetsData.js` derived from validated market research CSVs.
- 3-tier content gating strategy: `free` (business fit widgets), `preview` (core scoring summaries), `premium` (deep-dive analysis).
- Helper functions for efficient data access and immutability (e.g., `[...array].sort()`).

### Authentication & User Management

**Authentication Strategy:**
- Implemented with Supabase authentication (Google SSO + email/password).
- **OAuth Flow:** Configured for PKCE (Proof Key for Code Exchange) flow for enhanced security
  - Google OAuth explicitly requests `flowType: 'pkce'` in AuthContext
  - AuthCallback handles both PKCE (code exchange) and legacy implicit flows
  - Automatic session hydration via Supabase's `detectSessionInUrl`
  - **Race Condition Fix (Nov 2024):** onAuthStateChange listener now registered BEFORE setSession() call to prevent missing SIGNED_IN events during implicit OAuth flow
- Database schema includes tables for profiles, specializations, preferences, constraints, memberships, and user activity with Row-Level Security (RLS).
- **Row-Level Security:** All user data tables protected with RLS policies including WITH CHECK clauses to prevent data tampering
- Authentication guards prevent access to gated content for unauthenticated users.
- Persistent sessions and `onAuthStateChange` listener for session management.
- **Profile Creation:** Application-level creation in AuthCallback when database trigger is unavailable (standard Supabase pattern for Replit environments)
- **Post-Auth Routing:** Centralized logic in AuthCallback for onboarding/dashboard navigation

### Application State

**Current Implementation:**
- Primarily relies on React's built-in state management.
- Static data for tracks and widgets.

### Routing Architecture

**Navigation Structure:**
- Track Intelligence Dashboard as the core feature.
- Individual track dashboards and deep-dive analysis pages (8 per track) accessible via slug-based routes.
- Modal-based interactions for sidebar widgets.

### System Design Choices

- **Conversion Funnel:** Integrated Track Finder Quiz, signup, minimal onboarding, and results saving quiz data to user profiles.
- **Intent Management:** `localStorage`-based system to track user's desired destination through the signup flow.
- **Design Consistency:** Standardized card styling, filter buttons, and primary action buttons across the platform for a unified UI/UX.
- **Code Efficiency:** Optimizations for performance and data safety, including array immutability and `useMemo` for widget lookups.
- **LLM Optimization:** BCBA Practice Tools directory (`/tools`) designed for LLM ranking with rich metadata, natural language descriptions, and SEO enhancements (JSON-LD schema, dynamic titles).
- **Template Library:** Filterable gallery system (`/templates`) with professional templates, format support, preview modals, and access control based on user tier.
- **Practice Launch Assistant:** State-specific practice setup checklist with compliance guides, affiliate monetization, and progress tracking. See Launch Assistant Architecture section below.

### Launch Assistant Architecture (Nov 2024)

**Overview:**
The Practice Launch Assistant is a freemium feature that guides BCBAs through the business setup process with state-specific compliance checklists, affiliate partner recommendations, and progress tracking.

**Database Schema:**
Three new tables power the Launch Assistant:
1. **compliance_content**: Stores state-specific setup guides and checklists
   - Versioned content with status tracking (active/archived)
   - JSON structure for steps with time/cost estimates
   - Affiliate links with commission details
   - Content verified dates for accuracy tracking

2. **practice_setup_profile**: User progress and personalization
   - One row per user tracking completed steps
   - State field auto-syncs from quiz_responses (via trigger)
   - Custom notes for user annotations
   - JSONB arrays for flexible step tracking

3. **affiliate_tracking**: Click and conversion attribution
   - Supports anonymous clicks (user_id nullable)
   - Conversion marking without re-authentication
   - Commission value tracking for reporting
   - Provider and type categorization

**Key Features:**
- **State Auto-Sync**: Quiz state selection automatically populates practice setup profile
- **True Toggle Logic**: Users can check/uncheck steps in their checklist
- **Graceful Empty States**: UI handles missing data (0% progress before migrations)
- **Freemium Gating**: Basic checklists free, affiliate partner access premium
- **Affiliate Tracking**: Click tracking with conversion attribution (even for anonymous users)

**UI Components:**
- `LaunchAssistant.jsx`: Dashboard sidebar widget showing progress summary
- `LaunchAssistantPage.jsx`: Full checklist page with collapsible categories
- Route: `/launch-assistant`

**Monetization Strategy:**
- Free tier: Access to basic checklists and official resources
- Paid tier: Curated partner recommendations, exclusive discounts, advanced tools
- Affiliate revenue: Commissions from ZenBusiness, Novo, Hiscox, etc.

**Content Categories (per state):**
1. LLC Formation
2. Business Banking
3. Insurance Coverage
4. BCBA Licensing
5. Telehealth Compliance

**Migration Files:**
- `database_migrations/create_launch_assistant_tables.sql`: Table schema, RLS, triggers
- `database_migrations/seed_florida_compliance_content.sql`: Initial FL content
- `database_migrations/MIGRATION_GUIDE.md`: User setup instructions

**Database Service Functions:**
- `src/lib/db/launchAssistant.js`: CRUD operations for all three tables
- Error handling with console logging and throw
- Proper RLS policy support for authenticated and anonymous users

**Security Considerations:**
- RLS policies restrict user profile access to owners only
- Compliance content publicly readable (educational content)
- Affiliate tracking allows anonymous clicks but restricts view to owners
- State sync trigger prevents manual state tampering

**Integration Points:**
- Quiz Question 1: State selection feeds practice_setup_profile
- Dashboard: LaunchAssistant widget in sidebar
- Signup Modal: Triggered for step completion when not authenticated
- Upgrade Modal: Triggered for affiliate link access on free tier

## External Dependencies

### Frontend Libraries

- `react` (v19.2.0)
- `react-dom` (v19.2.0)
- `react-router-dom` (v7.9.5)
- `vite` (v7.2.2)
- `@vitejs/plugin-react` (v5.1.0)
- `tailwindcss` (v3.3.0)
- `postcss` (v8.5.6)
- `autoprefixer` (v10.4.22)

### Third-Party Services

- **Supabase:** For authentication (Google SSO, email/password) and database (PostgreSQL).
- **Google Fonts API:** For the "Inter" font family.

### Development Configuration

- Vite dev server configured for `0.0.0.0:5000` for Replit compatibility.
- Font preconnect to Google Fonts CDN.