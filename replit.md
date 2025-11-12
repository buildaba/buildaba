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