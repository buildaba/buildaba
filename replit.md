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

**Critical Bug Fixes (Nov 14, 2025):**
- QuizResultsSlides now safely handles null `archetype_id` by recomputing via `assignArchetype(answers)` instead of crashing on `.toUpperCase()`
- SignupModal no longer calls `onClose()` for quiz signups, preserving `pendingQuizResultId` until navigation completes
- Results page clears `pendingQuizResultId` after successful load to prevent stale data
- QuizAILoadingPage now uses optional chaining (`archetypeResult?.archetypeId`) to prevent crash when archetype assignment returns null
- Fixed question index mapping in `assignArchetype()` and `getQuizSummary()` after adding 3 qualifier questions (Q1-Q3) that shifted all subsequent question indices
- Added Array.isArray() guards to prevent ".map is not a function" errors on constraints/challenges fields

**Strategic Scoring Fixes (Nov 15, 2025):**
- **SignupModal question mapping fix**: Corrected question indices to account for 3 qualifier questions (Q1-Q3). Strategic questions now properly map: Q4=state, Q5=hours_per_week, Q6=budget, Q7=income_goal, Q8=constraints, Q9=challenges, Q10=experience_level, Q11=buyer_preference, Q12=delivery_style, Q13=hipaa_comfort, Q14=speed_to_revenue, Q15=credentialing_willing
- **Strategic field persistence**: Added all 5 missing strategic fields (buyer_preference, delivery_style, hipaa_comfort, speed_to_revenue, credentialing_willing) to database save logic in SignupModal
- **Strategic scoring activation**: Replaced legacy calculateScores() with calculateStrategicTrackScores() to enable practice model matching based on business objectives and constraints
- **Comprehensive defensive guards**: Added multi-layer error handling to strategicScoring.js to gracefully handle undefined track constants (TRACK_METADATA, TRACK_CODES, TRACK_NAMES), malformed quiz data, and incomplete answers without crashing. System degrades gracefully with user-friendly error messages instead of throwing TypeError
- **formatResults hardening**: Added entry guard that validates all track constants before processing, returns minimal valid results with system warning if constants undefined, and uses fallback values + optional chaining throughout to prevent crashes

### Feature Specifications

Key features include an 8-question Practice Model Assessment at `/quiz` which captures user data, stores responses, and recommends top 3 practice models. This assessment is part of an optimized conversion funnel, incorporating a quiz landing page, enhanced UX, an AI processing screen, archetype assignment, and a slides-based results page. The Practice Command Center Dashboard (`/dashboard`) provides a personalized experience based on quiz results. Core functionalities include Practice Model Analysis, an LLM-optimized `/tools` directory, and a filterable Template Library (`/templates`). The Practice Launch Assistant is a standalone widget offering state-specific compliance checklists and affiliate recommendations. The platform also includes a Hierarchical Compliance System (Compliance Operating System and Audit Defense Toolkit) with paid access, and a Freemium CEU Tracker for BACB recertification compliance, offering both free tracking features and premium services like certificate vaults and audit packet generation. Product and feature naming prioritize clarity and professional trust, using terms like "Practice Model" and "Assessment" to resonate with BCBAs.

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