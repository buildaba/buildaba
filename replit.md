# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to support Board Certified Behavior Analysts (BCBAs) in their transition to independent practice. It provides comprehensive tools, including dashboards for six practice models, a business fit analysis, scoring, and strategic guidance tailored to a user's experience and objectives. The platform aims to facilitate a seamless conversion funnel from initial assessment to signup, featuring robust authentication, a consistent design, and optimized content for discoverability and personalized recommendations. Its core ambition is to provide BCBAs with the resources to build, plan, and scale their independent practices, addressing key pain points such as compliance, financial instability, operational overload, market uncertainty, and professional isolation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions

The design is minimalist, inspired by templates, using Tailwind CSS with a single accent yellow color (`#f8d481`) and Google Fonts (Inter). It features clean typography and white cards. The dashboard utilizes a nested routing structure with a sidebar and main content area. The Features page (`/features`) follows IdeaBrowser's conversion-optimized design pattern with a sticky sidebar navigation, large interactive feature cards, and modal popups. The homepage redesign follows a freemium model with content gating, featuring a hero section with a quiz CTA, a unified 6-card practice model database, a Practice Launch Toolkit teaser (with embedded AI Assistant preview card showing premium feature), a template library preview, and premium features.

### Technical Implementations

The frontend is built with React 19, Vite 7, and React Router DOM v7. Authentication is handled by Supabase, utilizing Google SSO and email/password, with PKCE flow and robust Row-Level Security (RLS). Data primarily uses static local JS files and Supabase for user-specific data. State management is handled by React Query (@tanstack/react-query) for automatic caching, background refetching, and optimistic updates. A triple-layer safety net ensures user data always exists, creating or updating user profiles during signup and data fetches. The signup flow involves an anonymous quiz completion, storing results locally, followed by a conversion-optimized SignupModal. The scoring system uses a lookup-table approach. Navigation is optimized for user state: anonymous, free, and paid users see different features and CTAs.

### Feature Specifications

Key features include an 8-question Practice Model Assessment at `/quiz`, a Practice Command Center Dashboard (`/dashboard`), an LLM-optimized `/tools` directory, and a filterable Template Library (`/templates`). The Practice Launch Toolkit is a primary free value driver, offering state-specific compliance checklists and affiliate recommendations. The platform also includes a Hierarchical Compliance System and a Freemium CEU Tracker. The **Practice Launch AI Assistant** is a premium-gated chat feature powered by OpenAI GPT-4o mini, contextualizing responses to the user's practice model, state, and toolkit progress, implemented as a Supabase Edge Function with chat history persisted in `practice_ai_chats`. 

The **Email Automation System** (production-ready as of Nov 19, 2025) drives user activation and conversion through personalized, research-backed email sequences. Architecture: Queue-based system with two secured Supabase Edge Functions (`send-email` and `process-email-queue`) requiring SERVICE_ROLE_KEY authentication. Features 7-day onboarding sequence (7 emails) with conversion-optimized content, exponential backoff retry logic (1hr → 4hr → 16hr), duplicate send prevention, and comprehensive error handling. All templates include full HTML, personalization by practice model/state, and CAN-SPAM compliance. Email delivery via AgentMail API. Target metrics: 8-15% free-to-paid conversion. See `SETUP_EMAIL_SYSTEM.md` for deployment instructions.

### Database Configuration

The application exclusively uses **Supabase (Remote PostgreSQL)** for all data persistence. This includes user profiles, quiz responses, track scores, CEU tracking, and chat history. Environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are used for connection. The schema is fully set up with Row-Level Security (RLS) policies, triggers, and indexes, managed via migrations in `supabase/migrations/`.

### Site Structure & SEO Optimization

The platform features an SEO-optimized site structure with core pages like Affiliate Program (`/affiliate-program`), About (`/about`), How It Works (`/how-it-works`), and a comprehensive, SEO-optimized Help Center/FAQ system with Schema.org FAQPage markup. Legal pages (Privacy Policy, Terms of Service, BACB Ethics Compliance) are also included. The footer follows 2025 SEO best practices with 13 internal links and 1 CTA button across 4 columns to optimize for user experience and search engine ranking.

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

- **Supabase:** Used for authentication, PostgreSQL database, and Edge Functions.
- **Google Fonts API:** Utilized for the "Inter" font family.
- **OpenAI API:** Powers the Practice Launch AI Assistant with GPT-4o mini.
- **AgentMail:** Powers the Email Automation System.
