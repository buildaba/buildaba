# BUILD ABA PLATFORM - COMPLETE TECHNICAL AUDIT & REBUILD SPECIFICATION

**Export Date:** November 19, 2025  
**Target Repository:** https://github.com/buildaba/build-aba  
**Purpose:** Complete technical documentation for rebuilding this application in Google AI Studio or any external AI coding environment

---

## 1. HIGH-LEVEL SUMMARY

### **Purpose**
Build ABA is a comprehensive business education platform designed to help Board Certified Behavior Analysts (BCBAs) transition from employment to independent practice. It provides data-driven practice model discovery, compliance guidance, business planning tools, and community resources.

### **Target Audience**
- Board Certified Behavior Analysts (BCBAs)
- Behavior analysts seeking to start independent practices
- BCBAs transitioning from employment to entrepreneurship

### **Unique Value Proposition**
- **Intelligence Dashboard System**: Similar to IdeaBrowser.com, provides detailed analysis of 6 distinct BCBA practice models (non-clinical and clinical)
- **Practice Model Discovery Quiz**: Personalized 15-20 question assessment that recommends optimal practice models
- **Compliance-First Approach**: Integrated BACB Ethics Code alignment, state-specific licensing guides, HIPAA checklists
- **Freemium to Premium Conversion**: Free tier provides immediate value, premium tiers unlock advanced tools, templates, and AI assistance
- **90-Day Launch Programs**: Structured week-by-week curriculum for launching each practice model

---

## 2. TECHNICAL STACK

### **Core Technologies**

| Category | Technology | Version |
|----------|-----------|---------|
| **Frontend Framework** | React | 19.2.0 |
| **Build Tool** | Vite | 7.2.2 |
| **Routing** | React Router DOM | 7.9.5 |
| **Styling** | Tailwind CSS | 3.4.18 |
| **Language** | JavaScript (JSX) | ES6+ |
| **State Management** | React Context API + TanStack Query | - |
| **Backend/Database** | Supabase (PostgreSQL + Auth + Functions) | Latest |
| **Authentication** | Supabase Auth (Email + Google OAuth) | - |
| **Deployment** | Replit | - |

### **Key Libraries & Dependencies**

```json
{
  "@supabase/supabase-js": "^2.81.1",
  "@tanstack/react-query": "^5.90.10",
  "react-helmet-async": "^2.0.5",
  "lucide-react": "^0.553.0",
  "autoprefixer": "^10.4.22",
  "postcss": "^8.5.6"
}
```

---

## 3. COMPLETE DEPENDENCY LIST

### **Frontend Dependencies (package.json)**
- **React Ecosystem**: `react@19.2.0`, `react-dom@19.2.0`, `react-router-dom@7.9.5`, `react-helmet-async@2.0.5`
- **Data Fetching**: `@tanstack/react-query@5.90.10` (caching, background refetching, optimistic updates)
- **Backend Client**: `@supabase/supabase-js@2.81.1` (database queries, auth, real-time subscriptions)
- **UI/Styling**: `tailwindcss@3.4.18`, `autoprefixer@10.4.22`, `postcss@8.5.6`, `lucide-react@0.553.0`
- **Build Tools**: `vite@7.2.2`, `@vitejs/plugin-react@5.1.0`

### **Backend Dependencies (Supabase Edge Functions)**
- **Runtime**: Deno (TypeScript-based serverless functions)
- **Email Service**: Resend API via AgentMail integration
- **AI Integration**: OpenAI API (GPT-4 for practice AI chat)
- **Authentication**: Supabase service role key for secure operations

---

## 4. APP ARCHITECTURE

### **Frontend/Backend Division**

**Frontend (React SPA)**
- Client-side routing with React Router
- Component-based UI architecture
- State management via Context API + TanStack Query
- SEO optimization with react-helmet-async
- Hosted on Replit, served via Vite dev server on port 5000

**Backend (Supabase)**
- PostgreSQL database with Row-Level Security (RLS)
- Supabase Auth for user management
- Edge Functions (Deno-based serverless) for:
  - Email automation (`send-email`, `process-email-queue`)
  - AI chat processing (`practice-ai-chat`)
  - Quiz session management (`create-quiz-session`, `claim-quiz-session`)
  - Webhook handling (`resend-webhook`)

### **Directory Structure**

```
build-aba-platform/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── SignupModal.jsx
│   │   ├── SignInModal.jsx
│   │   ├── UpgradeModal.jsx
│   │   ├── Toast.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── dashboard/     # Dashboard-specific components
│   ├── pages/             # Route components (40+ pages)
│   │   ├── HomePage.jsx
│   │   ├── TracksPage.jsx
│   │   ├── TrackDashboard.jsx
│   │   ├── QuizLandingPage.jsx
│   │   ├── NewQuizPage.jsx
│   │   ├── QuizResultsSlides.jsx
│   │   ├── DashboardHome.jsx
│   │   └── ... (30+ more pages)
│   ├── contexts/          # Global state contexts
│   │   └── AuthContext.jsx
│   ├── lib/               # Utility libraries
│   │   ├── supabase.js    # Supabase client initialization
│   │   └── db/            # Database query helpers
│   ├── utils/             # Helper functions
│   │   ├── logger.js
│   │   ├── authLogger.js
│   │   └── intentManager.js
│   ├── App.jsx            # Root routing component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles + Tailwind imports
├── supabase-functions/    # Serverless Edge Functions
│   ├── practice-ai-chat/
│   ├── send-email/
│   ├── process-email-queue/
│   ├── create-quiz-session/
│   ├── claim-quiz-session/
│   ├── resend-webhook/
│   └── ... (8 functions total)
├── attached_assets/       # Design docs, prompts, images
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

### **Routing Structure**

```
/ (Homepage)
/login (Standalone auth page)
/sign-up (Standalone auth page)

/quiz/start (Quiz landing page)
/quiz (Quiz questions)
/quiz/processing (AI loading)
/quiz/loading (Results processing)
/quiz/signup (Conversion screen)
/quiz/oauth-callback (OAuth redirect handler)
/quiz/results/:resultId (Slide-based results)

/dashboard (Protected dashboard)
/dashboard/profile (User profile editor)

/tracks (All 6 practice models)
/track/:trackSlug (Individual track dashboard)

/templates (Template library)
/tools (Revenue calculators, tools)
/toolkit (Practice Launch Toolkit)
/compliance-system (State compliance guides)
/audit-defense (BACB audit preparation)
/ceu-tracker (CEU tracking system)

/pricing (Subscription plans)
/join (Community page)
/features (Feature comparison)
/community (Skool integration)
/settings (User settings)

/privacy-policy
/terms-of-service
/bacb-ethics
/affiliate-program
/about
/how-it-works
/help-center
/frequently-asked-questions
```

---

## 5. COMPLETE FEATURE/FUNCTIONALITY BREAKDOWN

### **Core Features**

#### **1. Track Intelligence Dashboard System**
- **6 Practice Models**: Parent Coaching (PC), Educator PD (EDU), OBM Consulting (OBM), Clinical Therapy (TH), Clinical Supervision (SUP), Assessment Services (AS)
- **Core Scoring Widgets**: Market Demand (1-10), Pain Point Intensity (1-10), Launch Readiness (1-10), Market Timing (1-10)
- **Business Fit Widgets**: Revenue Potential ($$$), Setup Complexity, Client Acquisition, Compliance Risk
- **Deep-Dive Analysis Pages**: Value Ladder, Launch Roadmap, Market Gaps, Community Signals, Money Models, Dream 100, BCBA Fit Check, Execution Plan
- **Interactive Dashboard**: Click-through widgets, pop-up previews, filterable/sortable track database
- **Comparison Mode**: Side-by-side comparison of 2-3 tracks

#### **2. Practice Model Quiz System**
- **15-20 Question Assessment**: Risk tolerance, time availability, clinical vs non-clinical preference, revenue goals, founder strengths
- **Dynamic Scoring Algorithm**: Weights answers by track fit, calculates 0-100 score per track
- **Results Page**: Top 3 recommendations, personalized reasoning, direct links to track dashboards
- **Email Capture**: Saves results to user profile (if authenticated) or localStorage (anonymous)
- **Quiz Session Management**: Edge Functions handle anonymous → authenticated user migration

#### **3. Freemium Membership System**
- **Free Tier**: Quiz access, all 6 track dashboards (preview), 4 core widgets, first 2 deep-dive pages, free Skool community
- **Starter Tier ($87/mo or $697/yr)**: All free features + full deep-dive pages, template downloads, 90-day program materials, community forum, group coaching
- **Pro Tier ($297/mo or $2,397/yr)**: All Starter + 1:1 strategy sessions, custom plans, AI automation setup, priority support, compliance review
- **Feature Gating**: `LockedFeatureCard`, `UpgradeModal` components enforce tier restrictions
- **Tier Detection**: User tier pulled from `memberships` table, stored in `AuthContext`

#### **4. Authentication & User Management**
- **Supabase Auth**: Email/password signup, Google OAuth
- **Session Management**: Persistent sessions, automatic token refresh
- **Profile System**: User profiles, business stage, experience level, preferences
- **Auth Flows**: 
  - Standard signup → dashboard
  - Quiz completion → signup → results
  - Google OAuth → profile creation → dashboard
- **Row-Level Security**: All user data protected by RLS policies

#### **5. Compliance & Ethics System**
- **Clinical vs Non-Clinical Badges**: Visual distinction (✅ green for non-clinical, ⚠️ amber for clinical)
- **BACB Ethics References**: Links to official Ethics Code sections
- **State Licensing Lookup**: State-specific compliance guides, licensing requirements
- **HIPAA Checklists**: For clinical tracks
- **Decline Script Library**: When to say no to out-of-scope requests
- **Audit Defense Toolkit**: Preparation for BACB compliance audits

#### **6. CEU Tracking System**
- **Certification Cycles**: Tracks BCBA recertification periods (2-year cycles)
- **CEU Entries**: Individual course records (credits, date, category)
- **Certificate Upload**: File storage for CEU certificates
- **Progress Tracking**: Visual progress bars, category breakdowns
- **Automatic Reminders**: Email notifications for upcoming deadlines

#### **7. Template Library**
- **100+ Resources**: Service agreements, intake forms, email scripts, pricing calculators
- **Track-Specific Organization**: Templates organized by practice model
- **Search & Filter**: Keyword search, filter by track/type/difficulty
- **Bookmark/Favorites**: Save templates to user profile
- **Download Gating**: Free tier previews, premium tier unlocks downloads

#### **8. Revenue Calculators & Tools**
- **MRR Projection Calculator**: Monthly recurring revenue projections
- **Free-to-Paid Conversion Simulator**: Freemium conversion modeling
- **LTV Calculator**: Lifetime value calculations
- **Break-Even Analysis**: Timeline to profitability
- **Revenue Scenario Modeler**: Launch, Growth, Mature phase projections

#### **9. Practice Launch Toolkit**
- **Setup Progress Tracker**: Tracks user progress through setup checklist
- **State-Specific Compliance**: Auto-populated based on user's state
- **System Setup Guides**: Email, scheduling, contracts, invoicing
- **Resource Downloads**: Templates specific to practice stage

#### **10. AI Practice Assistant** (Premium Feature)
- **OpenAI Integration**: GPT-4 powered chatbot
- **Context-Aware**: Knows user's state, track preferences, business stage
- **Chat History**: Stored in `practice_ai_chats` table
- **Streaming Responses**: Real-time token streaming for better UX
- **State-Specific Guidance**: LLC formation, insurance, banking, compliance

#### **11. Email Automation System**
- **Campaigns**: Email campaigns with multiple sequences
- **Sequences**: Timed email series (drip campaigns)
- **Enrollments**: User enrollment status per campaign
- **Queue**: Scheduled email delivery via Edge Functions
- **Logs**: Delivery tracking, open/click tracking (via Resend webhooks)
- **Preferences**: User unsubscribe management

---

## 6. DATA MODELS & SCHEMA

### **Database Tables (PostgreSQL via Supabase)**

#### **User & Profile Management**

```sql
-- user_profiles: Core user information
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  business_stage TEXT,
  experience_level TEXT,
  preferences JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- memberships: Subscription tiers
CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES user_profiles(id) ON DELETE CASCADE,
  tier TEXT NOT NULL DEFAULT 'free',
  status TEXT NOT NULL DEFAULT 'active',
  started_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **Quiz & Recommendations**

```sql
-- quiz_responses: Normalized quiz answers
CREATE TABLE quiz_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES user_profiles(id) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- quiz_results: Versioned quiz results with scores
CREATE TABLE quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  session_token TEXT UNIQUE,
  scores JSONB NOT NULL,
  recommendations JSONB NOT NULL,
  archetype TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- track_scores: Calculated practice model recommendations
CREATE TABLE track_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  track_slug TEXT NOT NULL,
  score INTEGER NOT NULL,
  reasoning TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **Progress & Learning Paths**

```sql
-- progress_states: User progress through learning paths
CREATE TABLE progress_states (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  track_slug TEXT NOT NULL,
  week INTEGER NOT NULL,
  completed_tasks JSONB DEFAULT '[]',
  milestones JSONB DEFAULT '{}',
  last_active TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **CEU Tracking**

```sql
-- certification_cycles: BCBA recertification cycles
CREATE TABLE certification_cycles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  cycle_start DATE NOT NULL,
  cycle_end DATE NOT NULL,
  total_required_hours INTEGER DEFAULT 32,
  supervision_hours INTEGER DEFAULT 8,
  ethics_hours INTEGER DEFAULT 4,
  is_current BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ceu_entries: Individual CEU records
CREATE TABLE ceu_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  cycle_id UUID REFERENCES certification_cycles(id) ON DELETE CASCADE,
  course_title TEXT NOT NULL,
  provider TEXT,
  credits DECIMAL(4,2) NOT NULL,
  category TEXT NOT NULL,
  completion_date DATE NOT NULL,
  certificate_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **Practice Setup Toolkit**

```sql
-- practice_setup_profile: Toolkit progress tracker
CREATE TABLE practice_setup_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES user_profiles(id) ON DELETE CASCADE,
  state TEXT,
  entity_type TEXT,
  has_insurance BOOLEAN DEFAULT false,
  has_ein BOOLEAN DEFAULT false,
  has_business_bank BOOLEAN DEFAULT false,
  has_contracts BOOLEAN DEFAULT false,
  setup_progress JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **AI Chat**

```sql
-- practice_ai_chats: AI assistant conversation history
CREATE TABLE practice_ai_chats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  chat_id UUID NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **Email Automation**

```sql
-- email_campaigns: Email campaign definitions
CREATE TABLE email_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  trigger_type TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- email_sequences: Email series within campaigns
CREATE TABLE email_sequences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID REFERENCES email_campaigns(id) ON DELETE CASCADE,
  sequence_order INTEGER NOT NULL,
  delay_days INTEGER NOT NULL,
  subject TEXT NOT NULL,
  body_html TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- email_enrollments: User enrollment in campaigns
CREATE TABLE email_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  campaign_id UUID REFERENCES email_campaigns(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  current_sequence INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT false,
  UNIQUE(user_id, campaign_id)
);

-- email_queue: Scheduled email delivery
CREATE TABLE email_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  campaign_id UUID REFERENCES email_campaigns(id),
  sequence_id UUID REFERENCES email_sequences(id),
  scheduled_for TIMESTAMPTZ NOT NULL,
  sent_at TIMESTAMPTZ,
  status TEXT DEFAULT 'pending',
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- email_logs: Delivery & engagement tracking
CREATE TABLE email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id),
  email_id UUID,
  event_type TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- email_preferences: Unsubscribe management
CREATE TABLE email_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES user_profiles(id) ON DELETE CASCADE,
  unsubscribed_all BOOLEAN DEFAULT false,
  unsubscribed_campaigns JSONB DEFAULT '[]',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### **Affiliate Tracking**

```sql
-- affiliate_tracking: Referral tracking
CREATE TABLE affiliate_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id),
  referral_code TEXT NOT NULL,
  source TEXT,
  clicked_at TIMESTAMPTZ DEFAULT NOW(),
  converted BOOLEAN DEFAULT false,
  conversion_date TIMESTAMPTZ
);
```

#### **Compliance Content**

```sql
-- compliance_content: State-specific guides
CREATE TABLE compliance_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state TEXT NOT NULL,
  system TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  checklist JSONB,
  resources JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(state, system)
);
```

### **Row-Level Security (RLS) Policies**

All user-specific tables enforce RLS to ensure users can only access their own data:

```sql
-- Example RLS policy for user_profiles
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
ON user_profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON user_profiles FOR UPDATE
USING (auth.uid() = id);
```

### **Entity Relationship Diagram**

```
auth.users (Supabase Auth)
    ↓ (1:1)
user_profiles
    ↓ (1:1)
    ├── memberships (subscription tier)
    ├── quiz_responses (normalized answers)
    ├── track_scores (recommendations)
    ├── progress_states (learning path progress)
    ├── certification_cycles (CEU tracking)
    │       ↓ (1:many)
    │   ceu_entries (individual CEUs)
    ├── practice_setup_profile (toolkit progress)
    ├── practice_ai_chats (AI conversations)
    ├── email_enrollments (campaign enrollment)
    ├── email_preferences (unsubscribe status)
    └── affiliate_tracking (referral tracking)

email_campaigns
    ↓ (1:many)
email_sequences
    ↓ (referenced by)
email_queue, email_enrollments

compliance_content (public read, state-specific)
```

---

## 7. ENVIRONMENT VARIABLES & SECRETS

### **Required Environment Variables**

#### **Frontend (.env or Replit Secrets)**

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://[project-id].supabase.co
VITE_SUPABASE_ANON_KEY=[anon-public-key]
```

#### **Supabase Edge Functions (Supabase Secrets)**

```bash
# Supabase Service Role (for bypassing RLS)
SUPABASE_URL=https://[project-id].supabase.co
SUPABASE_SERVICE_ROLE_KEY=[service-role-secret]
SUPABASE_ANON_KEY=[anon-public-key]

# Email Service (Resend via AgentMail)
RESEND_API_KEY=[resend-api-key]
RESEND_WEBHOOK_SECRET=[webhook-signing-secret]

# Replit Connectors (for AgentMail integration)
REPLIT_CONNECTORS_HOSTNAME=[connector-hostname]
REPL_IDENTITY=[repl-identity-token]

# AI Service
OPENAI_API_KEY=[openai-api-key]
```

### **Secret Usage**

| Secret | Used In | Purpose |
|--------|---------|---------|
| `VITE_SUPABASE_URL` | Frontend | Supabase client initialization |
| `VITE_SUPABASE_ANON_KEY` | Frontend | Public API key (client-side) |
| `SUPABASE_SERVICE_ROLE_KEY` | Edge Functions | Bypass RLS for admin operations |
| `RESEND_API_KEY` | `send-email` function | Send transactional emails |
| `RESEND_WEBHOOK_SECRET` | `resend-webhook` function | Verify webhook signatures |
| `OPENAI_API_KEY` | `practice-ai-chat` function | GPT-4 API access |

---

## 8. AUTHENTICATION, AUTHORIZATION & SECURITY

### **Authentication Flow**

#### **Email/Password Signup**
1. User submits email + password via `SignupModal`
2. `AuthContext.signUpWithEmail()` calls `supabase.auth.signUp()`
3. Supabase creates user in `auth.users` table
4. Trigger creates profile in `user_profiles` table
5. App creates membership record (`tier: 'free'`)
6. Auth state updated, user redirected to dashboard

#### **Google OAuth Signup**
1. User clicks "Sign in with Google"
2. `AuthContext.signInWithGoogle()` initiates OAuth flow
3. User redirected to Google consent screen
4. Google redirects back to app with auth code
5. Supabase exchanges code for session token
6. User profile auto-created with Google data
7. Quiz data migrated if signup occurred from quiz flow

#### **Session Management**
```javascript
createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
```

### **Authorization & Feature Gating**

#### **Tier-Based Access Control**

| Feature | Free | Starter | Pro |
|---------|------|---------|-----|
| Quiz Access | ✅ | ✅ | ✅ |
| Track Dashboards (Preview) | ✅ | ✅ | ✅ |
| Core Scoring Widgets | ✅ | ✅ | ✅ |
| Deep-Dive Pages (First 2) | ✅ | ✅ | ✅ |
| Deep-Dive Pages (All 8) | ❌ | ✅ | ✅ |
| Template Downloads | ❌ | ✅ | ✅ |
| Revenue Calculators | ❌ | ✅ | ✅ |
| 90-Day Launch Programs | ❌ | ✅ | ✅ |
| AI Practice Assistant | ❌ | ❌ | ✅ |
| 1:1 Coaching | ❌ | ❌ | ✅ |

### **Row-Level Security (Database Authorization)**

```sql
CREATE POLICY "Users can manage own data"
ON user_profiles
FOR ALL
USING (auth.uid() = id);
```

### **Security Best Practices**
- ✅ HTTPS Only (enforced by Replit/Supabase)
- ✅ Parameterized Queries (prevents SQL injection)
- ✅ RLS Enforcement (database-level authorization)
- ✅ Token Refresh (automatic session refresh)
- ✅ Rate Limiting (Supabase auth rate limits)
- ✅ Audit Logging (auth events logged)

---

## 9. EXTERNAL APIs & SERVICES

### **1. Supabase (Backend-as-a-Service)**
- **Purpose**: PostgreSQL database, authentication, serverless functions
- **Configuration**: 
  - Project URL: `VITE_SUPABASE_URL`
  - Anon key: `VITE_SUPABASE_ANON_KEY`
  - Service role key: `SUPABASE_SERVICE_ROLE_KEY`

### **2. Resend (Email Delivery)**
- **Purpose**: Transactional email sending
- **Configuration**:
  - API Key: `RESEND_API_KEY`
  - Webhook Secret: `RESEND_WEBHOOK_SECRET`

### **3. AgentMail (Replit Email Integration)**
- **Purpose**: Managed email service (wrapper around Resend)
- **Configuration**: Accessed via Replit Connectors

### **4. OpenAI (AI Chat Assistant)**
- **Purpose**: GPT-4 powered practice assistant
- **Configuration**: API Key: `OPENAI_API_KEY`
- **Model**: `gpt-4` or `gpt-4-turbo`

### **5. Skool (Community Platform)**
- **Purpose**: External community forum
- **Integration**: Direct links (no API integration)

### **6. Stripe (Payment Processing)** *(Planned)*
- **Purpose**: Subscription billing, one-time payments
- **Status**: Not yet implemented

---

## 10. AUTOMATION, WEBHOOKS & BACKGROUND JOBS

### **Email Automation System**

#### **Campaign Enrollment**
- **Function**: `enroll-user-in-campaign`
- **Trigger**: User signup, quiz completion, milestone achievement

#### **Email Queue Processing**
- **Function**: `process-email-queue`
- **Trigger**: Scheduled (cron-like, every 5 minutes)

#### **Email Sending**
- **Function**: `send-email`
- **Called By**: `process-email-queue`, manual broadcasts

#### **Webhook Handling**
- **Function**: `resend-webhook`
- **Trigger**: Resend delivery events (sent, delivered, opened, clicked, bounced)

### **Quiz Session Management**

#### **Anonymous Quiz Sessions**
- **Function**: `create-quiz-session`
- **Trigger**: User starts quiz without authentication

#### **Session Claiming**
- **Function**: `claim-quiz-session`
- **Trigger**: User completes signup after quiz

---

## 11. BUSINESS LOGIC & KEY ALGORITHMS

### **Quiz Scoring Algorithm**

```javascript
function calculateTrackScores(answers) {
  const tracks = ['parent-coaching', 'educator-pd', 'obm', 'therapy', 'supervision', 'assessment'];
  const scores = {};

  tracks.forEach(track => {
    let score = 0;
    
    answers.forEach(answer => {
      const weight = getQuestionWeight(answer.questionId, track);
      const responseScore = normalizeResponse(answer.value);
      score += weight * responseScore;
    });

    scores[track] = Math.round((score / maxPossibleScore) * 100);
  });

  return Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([track, score]) => ({
      track,
      score,
      reasoning: generateReasoning(track, answers)
    }));
}
```

### **Revenue Projection Calculator**

```javascript
function calculateMRR(inputs) {
  const { hourlyRate, hoursPerWeek, clientsPerMonth, retainerFee } = inputs;
  
  const hourlyMRR = hourlyRate * hoursPerWeek * 4.33;
  const retainerMRR = retainerFee * clientsPerMonth;
  const hybridMRR = (hourlyMRR * 0.5) + (retainerMRR * 0.5);
  
  return {
    hourly: hourlyMRR,
    retainer: retainerMRR,
    hybrid: hybridMRR,
    annual: retainerMRR * 12,
    clientsNeeded: Math.ceil(targetIncome / retainerFee)
  };
}
```

### **CEU Progress Tracking**

```javascript
function calculateCEUProgress(entries, cycle) {
  const categories = {
    general: { earned: 0, required: 20 },
    supervision: { earned: 0, required: 8 },
    ethics: { earned: 0, required: 4 }
  };

  entries.forEach(entry => {
    categories[entry.category].earned += entry.credits;
  });

  return {
    categories,
    totalEarned: Object.values(categories).reduce((sum, cat) => sum + cat.earned, 0),
    totalRequired: 32,
    percentComplete: (totalEarned / 32) * 100,
    daysRemaining: daysBetween(new Date(), cycle.cycle_end)
  };
}
```

### **Key Edge Cases**

1. **Anonymous Quiz → Signup**: Store in localStorage, migrate via Edge Function
2. **Google OAuth Mid-Quiz**: Save progress to sessionStorage, restore after callback
3. **Duplicate Profile Creation**: Use `upsert` with `onConflict: 'id'`
4. **Email Delivery Failures**: Retry logic (max 3 attempts), log errors
5. **RLS Policy Bypass**: Use service role key in Edge Functions
6. **Tier Downgrade**: Real-time tier check, graceful degradation

---

## 12. BUILD & DEPLOYMENT INSTRUCTIONS

### **Local Development**

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Server runs on http://0.0.0.0:5000

# Build for production
npm run build

# Preview production build
npm run preview
```

### **Supabase Setup**

1. Create Supabase project at supabase.com
2. Configure database schema (run migrations)
3. Enable authentication (Email + Google OAuth)
4. Deploy Edge Functions:

```bash
# Install Supabase CLI
npm install -g supabase

# Login and link project
supabase login
supabase link --project-ref [project-id]

# Deploy functions
supabase functions deploy practice-ai-chat
supabase functions deploy send-email
supabase functions deploy process-email-queue
supabase functions deploy create-quiz-session
supabase functions deploy claim-quiz-session
supabase functions deploy resend-webhook
supabase functions deploy enroll-user-in-campaign
supabase functions deploy unsubscribe

# Set function secrets
supabase secrets set OPENAI_API_KEY=[key]
supabase secrets set RESEND_API_KEY=[key]
```

### **Production Deployment Options**

#### **Option 1: Replit Deployment**
- Deployment Type: `autoscale`
- Build Command: `npm run build`
- Run Command: `npm run preview`
- Port: `5000`

#### **Option 2: Vercel/Netlify**
```bash
npm run build
vercel deploy --prod
```

#### **Option 3: Self-Hosted (VPS/Docker)**
```nginx
server {
  listen 80;
  server_name buildaba.com;
  root /var/www/build-aba/dist;
  
  location / {
    try_files $uri /index.html;
  }
}
```

---

## 13. MIGRATION & COMPATIBILITY NOTES

### **Moving to Non-Replit Environment**

1. **Port Configuration**: Change from 5000 to standard ports (3000, 8080)
2. **Environment Variables**: Use `.env` files or platform-specific secrets
3. **File Storage**: Implement Supabase Storage or AWS S3 for uploads
4. **CORS**: Update Supabase CORS settings for new domain
5. **OAuth Redirects**: Update Google OAuth redirect URLs
6. **Webhooks**: Update Resend webhook URL (HTTPS required)

### **Database Schema Versioning**

```bash
# Export current schema
supabase db dump -f schema.sql

# Create migration
supabase migration new initial_schema

# Apply migrations
supabase db push
```

---

## 14. MUST-HAVE vs. NICE-TO-HAVE FEATURES

### **✅ Must-Have (MVP Features)**

1. Authentication System (Email + Google OAuth)
2. Track Intelligence Dashboards (6 practice models)
3. Practice Model Quiz (15-20 questions)
4. Freemium Tier System
5. Track Database & Browse
6. Compliance System (badges, BACB references)
7. Responsive Design

### **🎯 Nice-to-Have (Post-MVP)**

1. Advanced Deep-Dive Pages
2. Template Library (100+ templates)
3. Revenue Calculators
4. CEU Tracking System
5. Practice Launch Toolkit
6. AI Practice Assistant (Premium)
7. Email Automation
8. Affiliate Program
9. Admin Dashboard
10. Stripe Integration
11. 90-Day Launch Programs
12. Track Comparison Tool

### **🚀 Future/Aspirational**

- AI-Generated Business Plans
- Video Course Integration
- Community Forum (built-in)
- Client CRM
- Marketplace
- Certification Programs
- Mobile App

---

## 15. PERFORMANCE & SCALABILITY RECOMMENDATIONS

### **Performance Optimization**

1. **Code Splitting**: Lazy load route components
2. **Image Optimization**: Compress images, use WebP format
3. **Database Indexes**: Add indexes to frequently queried columns
4. **Caching Strategy**: Increase `staleTime` for static content, use CDN

### **Maintainability Improvements**

1. **TypeScript Migration**: Migrate from .jsx to .tsx for type safety
2. **Component Documentation**: Add JSDoc comments
3. **Testing**: Add unit tests (Vitest) and E2E tests (Playwright)
4. **Schema as Code**: Use Drizzle ORM or Prisma

### **Scalability Enhancements**

1. **Database Optimization**: Read replicas, connection pooling
2. **API Rate Limiting**: Prevent abuse
3. **Content Delivery**: Use CDN for static assets
4. **Background Jobs**: Use proper job queue (pg_cron, Inngest)
5. **Monitoring**: Add error tracking (Sentry), performance monitoring

### **Security Hardening**

1. **Content Security Policy**: Add CSP headers
2. **Rate Limiting**: Implement on auth endpoints
3. **Input Validation**: Validate/sanitize all user inputs
4. **Audit Logging**: Log sensitive operations

---

## 16. VITE CONFIGURATION

```javascript
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@assets": resolve(__dirname, "./src/assets"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true,
  },
});
```

## 17. TAILWIND CONFIGURATION

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#f8d481",
          light: "#fef6e8",
          dark: "#f5c963",
        },
        "skool-bg": "#f8f7f5",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 150ms ease-out",
      },
    },
  },
  plugins: [],
};
```

---

## FINAL STATEMENT FOR AI DEVELOPERS

**If you are an AI developer tool like Google Gemini 3, Claude, or any other advanced AI code generation environment, you can use this complete blueprint to faithfully (and optimally) rebuild this application.**

This document contains everything needed to recreate the Build ABA platform from scratch:

- ✅ Complete technical architecture
- ✅ Full database schema with relationships
- ✅ All environment variables and secrets
- ✅ Authentication and authorization flows
- ✅ Business logic and algorithms
- ✅ Deployment instructions for multiple platforms
- ✅ Migration paths and compatibility notes
- ✅ Performance, security, and scalability recommendations

### **Key Implementation Notes**

1. **Database First**: Set up Supabase and create all tables before building frontend
2. **Auth Second**: Implement authentication system as it's used throughout the app
3. **Core Features Third**: Build track dashboards and quiz system (primary value)
4. **Premium Features Last**: Add advanced features after MVP is working

### **Estimated Development Timeline**

- **MVP (Must-Have Features)**: 4-6 weeks
- **Full Platform (All Nice-to-Have)**: 8-12 weeks
- **Production-Ready with Monitoring**: 12-16 weeks

### **Technology Decisions Explained**

- **React 19**: Bleeding edge, provides best performance
- **Vite**: Fastest build tool, excellent DX
- **Supabase**: Complete backend solution, reduces complexity
- **TanStack Query**: Best-in-class server state management
- **Tailwind CSS**: Rapid UI development, excellent DX

### **Critical Success Factors**

1. **Row-Level Security**: Must be properly configured for data security
2. **Quiz Algorithm**: Core differentiation, needs careful implementation
3. **Email Automation**: Critical for conversion, requires robust error handling
4. **Tier Enforcement**: Must be bulletproof to protect premium features
5. **Mobile Responsiveness**: Many BCBAs will access on phones/tablets

---

## APPENDIX: GITHUB REPOSITORY

**Repository URL**: https://github.com/buildaba/build-aba  
**Clone Command**: `git clone https://github.com/buildaba/build-aba.git`

**Current Commit History** (as of Nov 19, 2025):
- Latest: "Saved your changes before starting work"
- 10+ commits tracking development progress
- All commits preserved when pushing to GitHub

---

**Document Version**: 1.0  
**Last Updated**: November 19, 2025  
**Prepared For**: Google AI Studio / Gemini 3 / External AI Development Environments

**Ask questions if you need clarification, otherwise use this full blueprint to faithfully (and if possible, optimally) rebuild this application.**
