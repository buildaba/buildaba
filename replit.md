# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to support Board Certified Behavior Analysts (BCBAs) in their transition to independent practice. It provides comprehensive tools, including dashboards for six practice models, a business fit analysis, scoring, and strategic guidance tailored to a user's experience and objectives. The platform aims to facilitate a seamless conversion funnel from initial assessment to signup, featuring robust authentication, a consistent design, and optimized content for discoverability and personalized recommendations. Its core ambition is to provide BCBAs with the resources to build, plan, and scale their independent practices, addressing key pain points such as compliance, financial instability, operational overload, market uncertainty, and professional isolation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions

The design is minimalist, inspired by templates, using Tailwind CSS with a single accent yellow color (`#f8d481`) and Google Fonts (Inter). It features clean typography and white cards. The dashboard utilizes a nested routing structure with a sidebar and main content area. The sidebar includes a profile card displaying avatar, practice model, completion percentage, tier badge, and an 'Edit Profile' button. The main content is organized into stacked sections: Practice Toolkit, Workspace (with embedded widgets), Learning Path, and Quick Links. Personalized track recommendations include 2-3 justifications based on quiz answers. Compliance and audit toolkits use collapsed accordions for content organization, reducing visual clutter. A CEU Tracker preview mode offers immediate value visualization.

The Features page (`/features`) follows IdeaBrowser's conversion-optimized design pattern with a sticky sidebar navigation, large interactive feature cards, and modal popups. The sidebar contains all 8 feature categories with smooth scrolling and active state tracking. Feature cards display in a 3-column grid with simple hover effects (no gradients or play overlays per user preference). The AI & Automation category includes the Practice Launch AI Assistant feature card with detailed description. Clicking any card opens a modal with the feature details, tier requirement messaging, and a "Compare Plans" CTA linking to `/pricing`. The simplified header removes hero sections in favor of a minimal title and description.

### Technical Implementations

The frontend is built with React 19, Vite 7, and React Router DOM v7 for client-side routing. Authentication is handled by Supabase, utilizing Google SSO and email/password, with PKCE flow and robust Row-Level Security (RLS). Data primarily uses static local JS files and Supabase for user-specific data.

**State Management & Data Layer:** The application uses React Query (@tanstack/react-query) for server state management, providing automatic caching, background refetching, and optimistic updates. Centralized data hooks in `src/hooks/useUserData.js` abstract all database operations and provide a consistent interface for components. Query invalidations are scoped to user-specific keys to prevent unnecessary refetches. Cache configuration: 5-minute stale time, 1 retry, no window refocus refetching.

**Data Initialization:** A triple-layer safety net ensures user data always exists: (1) created during quiz signup in `saveQuizDataToDatabase`, (2) auto-created in React Query hooks if missing during fetch, (3) auto-created in mutation functions before updates. The `practice_setup_profile` table is guaranteed to exist for all users through these mechanisms.

**Known Limitations:** The `updateCompletedSteps` mutation uses a read-modify-write pattern, which creates a theoretical race condition if a user rapidly clicks multiple toolkit checkboxes simultaneously (within ~100ms). The second click could overwrite the first. This edge case is extremely unlikely in normal usage and is mitigated by UI safeguards (disabling checkboxes during mutations). A fully atomic solution would require implementing Supabase RPC functions with Postgres array operators.

The signup flow involves an anonymous quiz completion, storing results locally, followed by a conversion-optimized SignupModal. After successful signup, quiz data is saved to `quiz_responses` and `track_scores` tables, and the user is redirected to a personalized results page. The scoring system uses a simple, reliable lookup-table approach to calculate practice model recommendations based on quiz answers.

The dashboard architecture has been simplified to focus on practical tools. Track recommendations reside only on the quiz results page. The dashboard layout is organized into compact rows: Practice Launch Toolkit Preview, Foundations Course, Premium Features grid, 6-Month Learning Path, and Quick Links. The full toolkit is accessible on a dedicated page.

Navigation is optimized for user state: anonymous users see features, tools, templates, and pricing with a "Start Free Assessment" CTA; free users see dashboard, tools, templates, and a prominent "Upgrade" button; paid users see dashboard, community, tools, templates, and a "Premium" badge.

The homepage redesign follows a freemium model with content gating. It features a hero section with a quiz CTA, a unified 6-card practice model database, a Practice Launch Toolkit teaser (with embedded AI Assistant preview card showing premium feature), a template library preview, and premium features. Content is gated such that the Parent Coaching dashboard and the Practice Launch Toolkit are free upon signup, while other practice model dashboards, templates, compliance tools, AI Assistant full access, and advanced CEU features require a premium upgrade.

### Feature Specifications

Key features include an 8-question Practice Model Assessment at `/quiz` which captures user data, stores responses, and recommends top 3 practice models. This assessment is part of an optimized conversion funnel. The Practice Command Center Dashboard (`/dashboard`) provides a personalized experience based on quiz results. Core functionalities include Practice Model Analysis, an LLM-optimized `/tools` directory, and a filterable Template Library (`/templates`). The Practice Launch Toolkit is the primary free value driver, offering state-specific compliance checklists and affiliate recommendations across 5 essential setup categories. The platform also includes a Hierarchical Compliance System (Compliance Operating System and Audit Defense Toolkit) with paid access, and a Freemium CEU Tracker for BACB recertification compliance, offering both free tracking features and premium services.

The **Practice Launch AI Assistant** is a premium-gated chat feature positioned below the Practice Launch Toolkit on the dashboard. Free users see a locked state with popular questions and an upgrade CTA, creating a natural conversion flow (toolkit → questions → upgrade). Premium users receive personalized AI guidance powered by OpenAI GPT-4o mini, with responses contextualized to their practice model, state location, and toolkit progress. The AI is implemented as a Supabase Edge Function for secure API key management, with chat history persisted in the `practice_ai_chats` table protected by Row-Level Security policies. Cost-effective at approximately $3/month for 1,000 chats.

### Database Configuration

**Database Provider: Supabase (Remote PostgreSQL)**

This application uses **Supabase exclusively** for all data persistence. All user profiles, quiz responses, track scores, CEU tracking, and chat history are stored in the remote Supabase database.

**Connection Details:**

- Environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (stored in Replit Secrets)
- Client initialization: `src/lib/supabase.js`
- Project URL: `https://zunkcnvoalnibzeiogiw.supabase.co`

**Important: Two Databases Exist, But Only One Is Used**

1. **Supabase (Remote)** ✅ - Your production database. All app data is stored here.
2. **Replit's Local Dev Database** ❌ - Unused. The `javascript_database` integration shows "NEEDS SETUP" but can be ignored - it's not connected to the app.

**Active Supabase Tables:**

- `profiles` - User accounts and basic information
- `memberships` - Subscription tier tracking (free/paid)
- `quiz_responses` - Practice model assessment answers
- `track_scores` - Calculated practice model recommendations
- `progress_states` - User progress and milestone tracking
- `certification_cycles` - BACB certification renewal periods
- `ceu_entries` - Individual continuing education courses
- `practice_ai_chats` - AI assistant conversation history
- `practice_setup_profile` - Practice Launch Toolkit progress
- `compliance_content` - State-specific compliance guides
- `affiliate_tracking` - Affiliate link click/conversion tracking
- `user_activity` - User interaction events (bookmarks, downloads)

**How to Check Data:**

- ✅ Use Supabase Dashboard SQL Editor for queries
- ✅ Check browser console logs for Supabase client messages
- ✅ View data directly in Supabase Table Editor
- ❌ Do NOT use Replit's SQL tool - it connects to the wrong (empty) database

**Schema Management:**
Database migrations are located in `supabase/migrations/` and have already been applied to the remote Supabase database. The schema is fully set up with Row-Level Security (RLS) policies, triggers, and indexes.

### Site Structure & SEO Optimization

The platform now features an SEO-optimized site structure with strategic page architecture and footer design:

**Core Pages:**

- **Affiliate Program** (`/affiliate-program`) - 30% recurring commission program page following Skool's structure with minimalist Build ABA design, featuring 3-step process cards and benefit highlights
- **About** (`/about`) - Platform mission, BACB independence statement, and core values
- **How It Works** (`/how-it-works`) - 3-phase journey explanation from assessment to launch to scale
- **Help Center** (`/help-center`) - SEO-optimized FAQ system organized by category (Getting Started, Pricing, Practice Setup, CEU Tracking, Templates, Technical Support)
- **Frequently Asked Questions** (`/frequently-asked-questions`) - Comprehensive SEO-optimized FAQ page with 40+ questions across 8 categories, sticky sidebar navigation, collapsible accordion Q&A, search functionality, and Schema.org FAQPage markup for Google rich snippets. Targets BCBA search intent with strategic internal linking and conversion CTAs
- **Legal Pages** - Privacy Policy, Terms of Service, and BACB Ethics Compliance pages with comprehensive, compliant content

**Footer Architecture (SEO-Optimized):**
The footer follows 2025 SEO best practices with **13 total links + 1 CTA button** across 4 columns:

- **Platform** (3 links): Practice Models, Templates, Tools
- **Get Started** (4 links + CTA): Start Free Assessment (yellow CTA button), How It Works, Pricing, FAQ
- **Company** (3 links): About, Affiliate Program, Chat with Us
- **Legal** (3 links): Privacy Policy, Terms of Service, BACB Ethics

This structure optimizes for user experience and SEO by limiting total footer links to avoid Google penalties (footers with 12+ links saw 40% less engagement), using descriptive anchor text, maintaining clear visual hierarchy with F-pattern layout, and prioritizing conversion paths. The footer is fully mobile-responsive with a 2-column grid on mobile devices. All footer links use internal navigation only (no external links) to maintain SEO value.

## External Dependencies

### Frontend Libraries

- `react`
- `react-dom`
- `react-router-dom`
- `@tanstack/react-query`
- `vite`
- `@vitejs/plugin-react`
- `tailwindcss`
- `postcss`
- `autoprefixer`
- `lucide-react`

### Third-Party Services

- **Supabase:** Used for authentication (Google SSO, email/password), PostgreSQL database, and Edge Functions for serverless backend logic.
- **Google Fonts API:** Utilized for the "Inter" font family.
- **OpenAI API:** Powers the Practice Launch AI Assistant with GPT-4o mini for cost-effective, personalized practice guidance.
