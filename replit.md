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

- **Conversion Funnel:** Integrated Track Finder Quiz with optimized signup flow:
  - **Authenticated users:** Quiz → Loading animation → Dashboard (results)
  - **Unauthenticated users:** Quiz → Signup screen → Loading animation → Dashboard (results)
  - Dashboard serves as the quiz results page, displaying track scores, recommendations, and personalized widgets
  - Quiz data stored in localStorage during completion, persisted to database by QuizLoadingPage after authentication
  - Simplified flow eliminates duplicate loading screens by showing signup BEFORE the loading animation for new users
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

### Hierarchical Compliance System Architecture (Nov 2024)

**Overview:**
Expanded the compliance content system from simple Practice Launch checklists into a comprehensive two-system architecture: **Compliance Operating System** (practice foundation) and **Audit Defense Toolkit** (payer compliance & risk mitigation).

**System Hierarchy:**
```
System (compliance_os / audit_defense)
  └─ Section (practice_launch, scope_ethics, etc.)
      └─ Category (llc_formation, business_banking, etc.)
          └─ Steps (individual checklist items)
```

**Database Schema Extensions:**
Extended `compliance_content` table with hierarchical fields:
- `system` (varchar): compliance_os | audit_defense
- `section` (varchar): Section identifier (e.g., practice_launch, scope_ethics)
- `category` (varchar): Legacy field, now represents subcategory within section
- `tier_requirement` (varchar): free | paid (for access control)
- `display_order` (int): Controls ordering within section/category

**Compliance Operating System:**
5 sections with mixed-tier access:
1. **Practice Launch** (FREE) - LLC, banking, insurance, licensing, telehealth
2. **Scope & Ethics** (PAID) - BACB guidelines, dual relationships, marketing compliance
3. **Client Agreements** (PAID) - Contracts, consent forms, financial agreements
4. **HIPAA Kit** (PAID) - Privacy policies, BAAs, security protocols
5. **Records & Retention** (PAID) - Documentation standards, storage requirements

**Audit Defense Toolkit:**
6 sections, entirely PAID tier:
1. **Payer & Credentialing** - Insurance setup, credentialing, enrollment
2. **Medicaid Audit Prep** - Documentation standards, billing compliance
3. **Clinical Documentation** - Progress notes, treatment plans, data collection
4. **Supervision Risk** - RBT oversight, supervision logs, fieldwork tracking
5. **Staff & RBT Compliance** - Onboarding, training, background checks
6. **Incident Response** - Crisis protocols, reporting requirements, client safety

**Security Implementation:**
- **Server-Side RLS Enforcement** - Two-policy approach preventing paid content exposure:
  1. "Anyone can view free compliance content" - tier_requirement = 'free'
  2. "Paid members can view paid compliance content" - tier_requirement = 'paid' AND profiles.membership->>'tier' = 'paid'
- **Tier Verification** - Database queries validate user tier via auth.uid() and profiles table
- **Client-Side Protection** - Data service functions accept userTier parameter but rely on RLS for actual enforcement
- **DevTools-Proof** - Direct Supabase calls cannot bypass RLS policies

**UI Components:**
- `ComplianceSystem.jsx` - Collapsible accordion widget for 5-section system (Section 1 free, 2-5 paid)
- `AuditDefenseToolkit.jsx` - Collapsible accordion widget for 6-section toolkit (entirely paid)
- Dashboard integration replacing old "Unlock Full Blueprint" CTA
- Lock icons for paid sections with upgrade prompts via UpgradeModal

**Data Service Functions:**
Extended `src/lib/db/launchAssistant.js` with tier-aware queries:
- `getSystemContent(state, system, userTier)` - Fetches all content for system filtered by tier
- `getSectionContent(state, system, section, userTier)` - Fetches section content with tier validation
- `getSystemProgress(userId, state, system, userTier)` - Calculates progress for accessible content only
- `getSectionProgress(userId, state, system, section, userTier)` - Section-level progress with tier filtering
- `getSystemSections(state, system)` - Returns section metadata for UI rendering

**Migration Files:**
- `database_migrations/extend_compliance_hierarchy.sql` - Schema extensions, RLS policies, indexes
- `database_migrations/seed_compliance_operating_system.sql` - 5 sections, 25+ categories
- `database_migrations/seed_audit_defense_toolkit.sql` - 6 sections, 30+ categories
- `database_migrations/COMPLIANCE_SYSTEM_MIGRATION_GUIDE.md` - Setup instructions

**Monetization Strategy:**
- **Freemium Hook** - Practice Launch (Section 1) provides immediate value to drive signups
- **Upgrade Drivers** - 10 paid sections with specialized compliance content justify premium tier
- **Dashboard Visibility** - Widgets show locked content with progress indicators prompting upgrades
- **Content Depth** - Each section contains multiple categories with detailed checklists

**Key Design Decisions:**
- Replaced single "Unlock Full Blueprint" CTA with two specialized compliance widgets
- Progress tracking excludes locked sections to prevent inflation for free users
- Collapsible accordions maintain clean dashboard design matching Skool-inspired aesthetic
- Server-side tier enforcement prevents client-side bypass vulnerabilities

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