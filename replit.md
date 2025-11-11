# Build ABA - Independent BCBA Practice Platform

## Overview

Build ABA is a business education platform designed to help Board Certified Behavior Analysts (BCBAs) transition from employment to independent practice. The platform provides comprehensive dashboards for six revenue track options (three non-clinical and three clinical), each with detailed scoring metrics, business fit analysis, and deep-dive strategic tools. Users can explore different business models, assess market opportunities, and receive personalized guidance based on their experience and goals.

## Recent Changes

**November 11, 2025** - Complete redesign to match Skool.com's minimal aesthetic:
- **Fixed Tailwind CSS**: Downgraded from v4 to v3 for stability and proper styling
- **Redesigned entire UI** to match Skool's clean, minimal aesthetic:
  - Single orange accent color (#FF8C42) replacing multi-color scheme
  - Clean white backgrounds (removed all gradients)
  - Simple card layouts with subtle borders instead of heavy shadows
  - Minimal, distraction-free interface
  - Subtle badges for clinical/non-clinical tracks (green/amber)
- Redesigned all pages: HomePage, TracksPage, TrackDashboard, QuizPage, PricingPage
- Updated all components to match minimal style (Header, Footer, ScoreWidget, BusinessFitCard)
- **Status**: Design and core UI components completed with Skool-style aesthetic. Functionality not yet implemented (authentication, database, payment processing, etc.)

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
- **Skool-inspired minimal design** with single accent color (#FF8C42 orange)
- Clean white backgrounds with subtle gray borders (no gradients or heavy shadows)
- Minimal color palette defined in `tailwind.config.js`
- PostCSS with Autoprefixer for CSS processing
- Google Fonts (Inter) for typography

**Component Structure**
- Track-based dashboard system with six distinct revenue tracks
- Interactive scoring widgets with modal/pop-up interactions
- Separation between "preview cards" (click for full pages) and "sidebar widgets" (modals only)
- Full analysis pages for deep-dive content (8 pages per track)

**Data Management**
- Track data stored in `src/data/tracks.js` as JavaScript objects
- Each track contains: identification (id, name, slug, code), clinical status flag, scoring metrics (market demand, pain intensity, launch readiness, market timing), business metrics (revenue range, setup complexity, client acquisition, compliance risk)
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