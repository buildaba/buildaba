# Email Automation System - Setup Guide

## Overview

This document explains how to deploy and use the complete email automation system for Build ABA. The system sends personalized, high-converting email sequences to optimize user onboarding and free-to-paid conversion.

## Architecture

**100% Server-Side for Security**

- **Database**: Supabase PostgreSQL (email_campaigns, email_sequences, email_enrollments, email_queue, email_logs, email_preferences)
- **Email Provider**: AgentMail (credentials stored server-side only via Replit Connector)
- **Enrollment**: Supabase RPC functions (secure server-side enrollment callable from frontend)
- **Sending**: `send-email` Edge Function (handles AgentMail API calls with retry logic)
- **Queue Processing**: `process-email-queue` Edge Function (renders templates, personalizes, sends emails)
- **Personalization**: Dynamic template engine with user quiz data (runs in Edge Function only)
- **Automation**: Triggered by Supabase cron job (every 15 minutes)

## Setup Steps

### 1. Database Migrations

Run the SQL migrations in your Supabase SQL Editor:

```bash
# In Supabase Dashboard → SQL Editor, run these in order:
1. supabase/migrations/009_email_automation.sql   # Creates tables and RLS policies
2. supabase/migrations/010_seed_email_campaigns.sql   # Seeds campaign data
3. supabase/migrations/011_email_rpc_functions.sql   # Creates secure enrollment RPCs
```

This creates 6 tables, 4 RPC functions, and seeds 2 campaigns (7-Day Onboarding with 7 sequences, Premium Feature Click with 3 sequences).

### 2. Deploy Edge Functions

Deploy both Edge Functions to Supabase:

```bash
# Install Supabase CLI (if not installed)
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Deploy both functions
supabase functions deploy send-email
supabase functions deploy process-email-queue

# Set required secrets (needed by Edge Functions to access AgentMail via Replit Connector)
supabase secrets set REPLIT_CONNECTORS_HOSTNAME=YOUR_REPLIT_CONNECTORS_HOSTNAME
supabase secrets set REPL_IDENTITY=YOUR_REPL_IDENTITY
```

**Important**: The Edge Functions need access to your Replit Connector environment variables to fetch AgentMail credentials securely on the server-side.

### 3. Configure AgentMail Connector

1. In Replit, ensure the AgentMail connector is properly configured
2. Set your "from" email address in the connector settings
3. Verify domain ownership in AgentMail dashboard (required for deliverability)

### 4. Test Email Sending

Test the system with a new signup:

```javascript
// Automatic enrollment happens on signup (already integrated in SignupPage.jsx)
// New users are automatically enrolled in "7-Day Onboarding" campaign

// Manually process the email queue (for testing)
import { processPendingEmails } from "./src/lib/email/emailService";
await processPendingEmails();
```

### 5. Automate Queue Processing (Production)

For production, set up a scheduled job to process the email queue:

**Option A: Supabase Cron Job (Recommended)**

Create a new Edge Function `process-email-queue`:

```typescript
// supabase/functions/process-email-queue/index.ts
import { createClient } from "jsr:@supabase/supabase-js@2";

Deno.serve(async () => {
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Get pending emails
  const { data: pendingEmails } = await supabase
    .from("email_queue")
    .select(
      "*, sequence:email_sequences(*), enrollment:email_enrollments(user:profiles(*))",
    )
    .eq("status", "pending")
    .lte("scheduled_for", new Date().toISOString())
    .limit(50);

  // Process each email by calling send-email function
  for (const email of pendingEmails || []) {
    // Render template, personalize, and send via send-email function
  }

  return new Response(
    JSON.stringify({ processed: pendingEmails?.length || 0 }),
  );
});
```

Then set up a Supabase cron job to run every 15 minutes:

```sql
-- In Supabase SQL Editor
SELECT cron.schedule(
  'process-email-queue',
  '*/15 * * * *', -- Every 15 minutes
  $$SELECT net.http_post(
    url := 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/process-email-queue',
    headers := '{"Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb
  )$$
);
```

**Option B: External Cron Service**

Use a service like EasyCron, cron-job.org, or GitHub Actions to call an API endpoint every 15 minutes.

**Option C: Manual Trigger (MVP)**

For MVP, manually trigger processing via a dashboard button:

```javascript
// In admin dashboard
<button onClick={() => processPendingEmails()}>Process Pending Emails</button>
```

## Email Campaigns

### 7-Day Onboarding Sequence

Automatically enrolled on signup. Timeline:

- **Day 0** (Immediate): Welcome email with practice model results
- **Day 1** (+24h): Compliance foundation mistake email
- **Day 2** (+48h): 3 essential systems setup
- **Day 3** (+72h): Revenue model education
- **Day 4** (+96h): Founder story (authenticity, transparency)
- **Day 5** (+120h): AI Assistant preview (premium feature tease)
- **Day 7** (+168h): Conversion ask (upgrade to premium)

### Premium Feature Click Sequence

Triggered when free users click locked premium features:

- **Day 0** (Immediate): Feature unlock offer
- **Day 3** (+72h): Social proof (how other BCBAs use it)
- **Day 7** (+168h): Final urgency (founding member pricing)

## Email Personalization

All emails automatically personalize using user quiz data:

- `{{first_name}}` - User's first name (from profile)
- `{{practice_model}}` - Top recommended practice model (from track_scores)
- `{{state}}` - User's state location (from quiz_responses)
- `{{unsubscribe_link}}` - CAN-SPAM compliant unsubscribe link

## Monitoring & Analytics

Track email performance via database queries:

```sql
-- Campaign performance
SELECT
  c.name,
  COUNT(DISTINCT e.user_id) as enrolled_users,
  COUNT(l.id) as emails_sent,
  COUNT(l.opened_at) as emails_opened,
  COUNT(l.clicked_at) as emails_clicked,
  ROUND(COUNT(l.opened_at)::numeric / NULLIF(COUNT(l.id), 0) * 100, 2) as open_rate,
  ROUND(COUNT(l.clicked_at)::numeric / NULLIF(COUNT(l.id), 0) * 100, 2) as click_rate
FROM email_campaigns c
LEFT JOIN email_enrollments e ON e.campaign_id = c.id
LEFT JOIN email_logs l ON l.campaign_id = c.id
GROUP BY c.id, c.name;

-- User engagement
SELECT
  u.email,
  COUNT(l.id) as emails_received,
  MAX(l.sent_at) as last_email_sent,
  COUNT(l.opened_at) as emails_opened,
  COUNT(l.clicked_at) as emails_clicked
FROM profiles u
LEFT JOIN email_logs l ON l.user_id = u.id
GROUP BY u.id, u.email
ORDER BY last_email_sent DESC;
```

## Troubleshooting

### Emails Not Sending

1. Check `email_queue` table for pending emails: `SELECT * FROM email_queue WHERE status = 'pending'`
2. Check Edge Function logs in Supabase Dashboard
3. Verify AgentMail connector credentials are valid
4. Check Edge Function environment variables are set correctly

### Failed Emails

Check `email_queue` for failed emails:

```sql
SELECT * FROM email_queue
WHERE status = 'failed'
ORDER BY created_at DESC;
```

Retry failed emails:

```sql
UPDATE email_queue
SET status = 'pending', retry_count = 0, error_message = NULL
WHERE status = 'failed';
```

### Unsubscribe Management

Users can unsubscribe via the link in email footers. Handle unsubscribe requests:

```javascript
// Create unsubscribe page at /unsubscribe
const { token } = useParams();

const handleUnsubscribe = async () => {
  await supabase
    .from("email_preferences")
    .update({ unsubscribed_all: true })
    .eq("unsubscribe_token", token);

  // Also pause all active enrollments
  await supabase
    .from("email_enrollments")
    .update({ status: "unsubscribed" })
    .eq("user_id", userId);
};
```

## Conversion Optimization Best Practices

1. **Subject Lines**: Keep under 50 characters, use curiosity/urgency
2. **Send Timing**: Emails scheduled for 10 AM user local time (highest open rates)
3. **Mobile-First**: All templates are responsive with large tap targets
4. **CAN-SPAM Compliance**: Every email has unsubscribe link + physical address
5. **Personalization Depth**: Use practice model + state data for relevance
6. **A/B Testing**: Test subject lines by creating duplicate sequences with different templates

## Cost Optimization

- **AgentMail**: ~$0.001 per email
- **Supabase Edge Functions**: First 2M invocations free, then $2 per 1M
- **Expected Monthly Cost** (1,000 signups): ~$5-10

## Roadmap

Future enhancements:

- [ ] A/B testing framework for subject lines
- [ ] Click tracking via redirect URLs
- [ ] Open tracking via pixel beacons
- [ ] Re-engagement campaign for inactive users (7+ days)
- [ ] Conversion attribution (which email led to upgrade)
- [ ] Segmentation by practice model or state
- [ ] Dynamic send time optimization per user timezone
- [ ] Admin dashboard for email analytics

## Support

For issues or questions, check:

1. Supabase Edge Function logs
2. `email_queue` and `email_logs` tables
3. AgentMail dashboard for delivery status
4. Browser console for frontend errors

---

**Last Updated**: November 19, 2025
**System Version**: 1.0.0
