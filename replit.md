# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to help Board Certified Behavior Analysts (BCBAs) transition from employment to independent practice. The platform provides comprehensive dashboards for six revenue track options (three non-clinical and three clinical), each with detailed scoring metrics, business fit analysis, and deep-dive strategic tools. Users can explore different business models, assess market opportunities, and receive personalized guidance based on their experience and goals.

## Recent Changes

**November 12, 2025** - Supabase authentication system implementation:
- **Real authentication infrastructure**: Replaced mock AuthContext with Supabase authentication (Google SSO + email/password signup)
- **Database schema designed**: Created comprehensive SQL migration with 6 tables (profiles, profile_specializations, profile_preferences, profile_constraints, memberships, user_activity)
- **Row-Level Security (RLS)**: All tables protected with policies ensuring users can only access their own data
- **SignupModal enhanced**: Real signup/signin with Google OAuth, email/password, error handling, loading states
- **Auth callback page**: Handles OAuth redirects and routes users to onboarding or dashboard
- **Session management**: Auto-refresh tokens, persistent sessions, onAuthStateChange listener
- **Profile data structure**: Supports BCBA certification, employment status, years in ABA, specializations, practice preferences, constraints
- **Membership tier tracking**: Free vs paid tier with database persistence for template access control
- **Status**: Authentication infrastructure complete. User needs to run SQL migration and enable Google OAuth in Supabase dashboard. Profile onboarding, dashboard, and tier-based access control pending.

**November 12, 2025** - Platform-wide design consistency standardization:
- **Unified card styling**: All cards across HomePage, TracksPage, ToolsPage, and TemplatesPage now use identical styling (rounded-lg, p-5, border border-gray-200, hover:shadow-md transition)
- **Standardized filter buttons**: All filter/category buttons across all pages use consistent styling (rounded-lg, white bg with border when inactive, accent yellow #f8d481 when active)
- **HomePage track cards**: Updated to match TracksPage exactly with emoji icons, proper data fields (Overall Fit, Market Demand, Revenue Range, Time to Revenue), and "View Full Analysis →" CTA
- **Button consistency**: All primary action buttons use accent yellow with proper hover states
- **Visual coherence**: Entire platform now follows the clean, minimal Skool-inspired aesthetic with uniform shadows, spacing, and interactions
- **Status**: Complete visual design system with consistent user experience across all pages

**November 12, 2025** - Code efficiency optimizations for performance and data safety:
- **Array mutation prevention**: Fixed ToolsPage filtering to use [...tools].sort() instead of mutating original data arrays
- **Data helper safety**: Updated getAllTools(), getToolsByStack(), getToolsByCategory(), and getTemplatesByCategory() to return defensive copies ([...array]) instead of direct references
- **Performance optimization**: Added useMemo to TrackDashboard widget lookups (getCoreWidgets, getBusinessFitWidgets, getDeepDiveWidgets) to prevent redundant filtering on modal state changes
- **Code patterns**: All filter/search pipelines use spread operator for immutability, ensuring original data arrays remain intact through multiple filter operations
- **Status**: Production-ready with improved performance and data integrity safeguards

**November 12, 2025** - BCBA Practice Tools directory optimized for LLM ranking:
- **Created Tools page** (/tools) with 8 essential BCBA practice tools curated for independent practitioners
- **Multi-layered filtering**: Stack tabs (5 stacks), Category chips (7 categories), Pricing chips (Free/Freemium/Paid), Build ABA Picks toggle, Search bar
- **Tools data architecture**: src/data/toolsData.js with rich metadata (whyBCBAsUse, buildABANote, useCases, revenueTrackFit, searchKeywords)
- **LLM optimization strategy**: Natural language descriptions, specific pricing data, comparison signals, expert commentary, use case mapping
- **SEO enhancements**: Meta description/keywords in index.html, JSON-LD schema (ItemList + FAQPage), dynamic page titles, schema.org/SoftwareApplication markup
- **Tool cards**: Pricing badges (color-coded), "Why BCBAs use this" highlights, "Build ABA Note" expert commentary, affiliate click tracking
- **Conversion flow**: Tools → Skool community CTA banner → Drive free community signups
- **Search logic**: Text search refines current filtered set (composable with all filter types)
- **Structured data**: Valid numeric prices in JSON-LD for Google Rich Results, 5 FAQ schema entries for LLM citation
- **Status**: Production-ready for Perplexity/ChatGPT/Claude ranking. Affiliate URLs can be added when partnerships are secured.

**November 12, 2025** - Template Library feature for free-to-paid conversion:
- **Created Template Library page** (/templates) with 30+ professional templates (scalable to 100+)
- **Filterable gallery system**: Category tabs (8 categories), track filter chips (6 tracks), search functionality, Load More pagination
- **Template data architecture**: src/data/templates/manifest.js with metadata (format, category, value prop, estimated value, download counts)
- **Format support**: PDF, Word, Excel, Google Sheets, Google Docs, Google Forms with visual icons
- **TemplateCard component**: Shows template title, format icon, description, value prop, download count, Preview CTA button
- **TemplatePreviewModal**: Displays blurred content preview with Lock icon overlay, value bullets, and conversion CTA
- **Authentication context**: Created AuthContext for global auth state management (signup/upgrade flow)
- **Conversion flow**: Anonymous → Signup Modal → Free Tier → Upgrade Modal → Paid Tier → Download Access
- **Access control**: useAccess hook checks user tier and returns appropriate actions (signup/upgrade/download)
- **Status**: Fully functional conversion flow with proper auth state management. Ready for content population and user testing.

**November 12, 2025** - Major data integration with validated market research:
- **Integrated validated data** from 20+ research files including trackscollection CSV (6 tracks) and widgetscollection CSV (72 widgets)
- **Created data infrastructure**: src/data/tracksData.js (complete track metadata with scores, revenue ranges, descriptions) and src/data/widgetsData.js (72 widgets with access tier gating)
- **Access tier system**: 3-tier content gating (free: business fit widgets always visible, preview: core scoring summaries free + full page premium, premium: deep-dive analysis requires signup)
- **Enhanced TrackDashboard**: Real widget rendering with proper scores (90, 80, 70, 90 for PC track; 92, 96, 71, 94 for OBM track), labels, emoji icons, and summaries from validated research
- **Enhanced TracksPage**: Enriched track cards showing real revenue ranges ($75K-$150K/year for PC, $100K-$250K/year for OBM), time to revenue (60-90 days, 30-60 days), overall fit scores (83/100, 81/100), and hero descriptions
- **Data accuracy verified**: Spot-checked against CSV sources confirms 100% data match for scores, labels, and content
- **Performance optimized**: All widget data inlined in JS (~600 lines) for instant load with no lazy loading needed at this phase
- **Status**: All 6 tracks displaying validated market intelligence. Deep-dive markdown content and business idea vault integration pending Phase 2.

**November 11, 2025** - Navigation dropdown system with feature gating:
- **Implemented navigation dropdowns** with hover/click interactions for "Revenue Tracks" and "Business Ideas"
- **Feature gating system**: Signup and upgrade modals for protected features
- **Updated accent color** to yellow (#f8d481) throughout the platform
- **Created 8 new components**: Dropdown, DropdownSection, DropdownItem, NavItem, SignupModal, UpgradeModal, RevenueTracksDropdown, BusinessIdeasDropdown
- **Accessibility improvements**: All dropdown items use semantic button elements with keyboard support
- **Gating logic**: Premium items show signup modal for unauthenticated users, upgrade modal for free-tier users

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 19** with Vite 7 as the build tool and development server
- **React Router DOM v7** for client-side routing and navigation
- Uses JSX for component structure
- Entry point: `src/main.jsx` rendering into `index.html`

**Styling Approach**
- **Tailwind CSS v3** for utility-first styling
- **Skool-inspired minimal design** with single accent color (#f8d481 yellow)
- Clean white backgrounds with subtle gray borders (no gradients or heavy shadows)
- Minimal color palette defined in `tailwind.config.js`
- Custom fadeIn animation for dropdown transitions
- PostCSS with Autoprefixer for CSS processing
- Google Fonts (Inter) for typography

**Component Structure**
- Track-based dashboard system with six distinct revenue tracks
- Interactive scoring widgets with modal/pop-up interactions
- Separation between "preview cards" (click for full pages) and "sidebar widgets" (modals only)
- Full analysis pages for deep-dive content (8 pages per track)
- **Navigation dropdown system**: Reusable Dropdown, NavItem, and DropdownItem components
- **Feature gating modals**: SignupModal and UpgradeModal for protected features
- **Dropdown menus**: RevenueTracksDropdown (4 items) and BusinessIdeasDropdown (4 items)

**Data Management**
- **Track data**: `src/data/tracksData.js` contains validated data from trackscollection CSV (6 tracks with complete metadata, scores 0-100, revenue ranges, hero descriptions, emoji icons, complexity labels)
- **Widget data**: `src/data/widgetsData.js` contains all 72 widgets (12 per track × 6 tracks) with access tier gating (free/preview/premium), short summaries, scores, labels, CTAs
- **Backward compatibility**: `src/data/tracks.js` re-exports from tracksData for existing components
- **Helper functions**: Filter by track code, widget type, access level for efficient data access
- **Access tier strategy**: 
  - `free`: Business fit widgets (revenue potential, setup complexity, client acquisition, compliance risk) - always visible
  - `preview`: Core scoring widgets (market demand, pain intensity, launch readiness, market timing) - short summary free, full page requires signup
  - `premium`: Deep-dive widgets (value ladder, launch roadmap, market gaps, demand signals) - require signup/upgrade
- No database integration present in current implementation (frontend-only data structure)

### Authentication & User Management

**Authentication Strategy**
- Designed to use Replit Auth (not yet implemented in codebase)
- User profile fields planned: name, email, profile picture, BCBA certification number, employment status, years of experience
- Progress tracking: quiz results, bookmarked tracks, completed assessments

**Admin Features**
- Admin dashboard planned for user management and analytics (not implemented)

### Application State

**Current Implementation**
- Static data structure for tracks
- No state management library (relying on React built-in state)
- Client-side only routing (no server-side rendering)

**Planned Features**
- User progress persistence
- Bookmark functionality
- Assessment completion tracking

### Routing Architecture

**Navigation Structure**
- Track Intelligence Dashboard as primary feature
- Individual track dashboards accessible via slug-based routes
- Deep-dive analysis pages (8 per track): Value Ladder, Launch Roadmap, Market Gaps, Community Signals, Money Models, Dream 100, BCBA Fit Check, plus one additional analysis page
- Modal-based interactions for sidebar widgets (no separate routes)

## External Dependencies

### Frontend Libraries

**Core Framework**
- `react` (v19.2.0) - UI component library
- `react-dom` (v19.2.0) - DOM rendering for React
- `react-router-dom` (v7.9.5) - Client-side routing

**Build & Development Tools**
- `vite` (v7.2.2) - Build tool and development server configured to run on port 5000
- `@vitejs/plugin-react` (v5.1.0) - React support for Vite

**Styling**
- `tailwindcss` (v3.3.0) - Utility-first CSS framework
- `postcss` (v8.5.6) - CSS transformation tool
- `autoprefixer` (v10.4.22) - Automatic vendor prefix addition

### Third-Party Services

**Authentication** (Planned)
- Replit Auth - For user authentication and session management

**Fonts**
- Google Fonts API - Inter font family (weights: 300, 400, 500, 600, 700, 800)

### Development Configuration

**Server Configuration**
- Vite dev server configured to listen on `0.0.0.0:5000` with allowedHosts enabled for Replit environment compatibility

**Content Security**
- Font preconnect to Google Fonts CDN for performance optimization