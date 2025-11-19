# Resend Email Infrastructure Setup Guide

This guide walks you through setting up the complete email campaign system for Build ABA using Resend, Supabase, and Replit.

## Architecture Overview

```
┌─────────────────┐
│  User Actions   │
│  (Signup/Upgrade)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Database Trigger│
│ (Auto-enroll)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ email_enrollments│
│ email_queue     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Cron Job       │
│  (Every 5 min)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│process-email-queue│
│ Edge Function   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Resend API     │
│  (Send Email)   │
└─────────────────┘
```

## Prerequisites

✅ **Completed:**
- Resend account created and domain connected (updates.buildaba.com)
- Resend SMTP connected to Supabase (for auth emails: support@updates.buildaba.com)
- Resend API key connected to Replit (for campaign emails: hello@updates.buildaba.com)
- RESEND_API_KEY secret added to Replit
- SUPABASE_SERVICE_ROLE_KEY secret added to Replit

## Step 1: Deploy Edge Functions to Supabase

You need to deploy 4 Edge Functions to your Supabase project:

### Install Supabase CLI (if not already installed)

```bash
npm install -g supabase
```

### Login to Supabase

```bash
supabase login
```

### Link to Your Project

```bash
supabase link --project-ref <your-project-ref>
```

Find your project ref in Supabase Dashboard → Settings → General → Reference ID

### Deploy Edge Functions

```bash
# Deploy all functions
supabase functions deploy send-email
supabase functions deploy enroll-user-in-campaign
supabase functions deploy process-email-queue
supabase functions deploy unsubscribe

# Set environment secrets for Edge Functions
supabase secrets set RESEND_API_KEY="<your-resend-api-key>"
supabase secrets set SUPABASE_URL="<your-supabase-url>"
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="<your-service-role-key>"
```

## Step 2: Seed Email Campaigns

Run the SQL script to create the Welcome and Premium Onboarding campaigns:

1. Open Supabase Dashboard → SQL Editor
2. Copy the contents of `supabase-seed-campaigns.sql`
3. Paste and run the query

This creates:
- **Welcome Series** campaign (3 emails: Day 0, Day 1, Day 3)
- **Premium Onboarding** campaign (3 emails: Day 0, Day 2, Day 5)

## Step 3: Set Up Database Triggers

Run the SQL script to enable auto-enrollment:

1. Open Supabase Dashboard → SQL Editor
2. Copy the contents of `supabase-triggers.sql`
3. Choose one of two approaches:

### Option A: Direct Database Triggers (Recommended - Simpler)

Uncomment the "direct" functions at the bottom of the file:

```sql
DROP TRIGGER IF EXISTS trigger_enroll_welcome_campaign ON profiles;
CREATE TRIGGER trigger_enroll_welcome_campaign
  AFTER INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION enroll_new_user_in_welcome_campaign_direct();

DROP TRIGGER IF EXISTS trigger_enroll_premium_onboarding ON memberships;
CREATE TRIGGER trigger_enroll_premium_onboarding
  AFTER INSERT OR UPDATE OF tier, status ON memberships
  FOR EACH ROW
  EXECUTE FUNCTION enroll_premium_user_in_onboarding_direct();
```

### Option B: Edge Function Triggers (Advanced)

Requires pg_net extension. Uncomment the pg_net sections and configure:

```sql
CREATE EXTENSION IF NOT EXISTS pg_net;
ALTER DATABASE postgres SET "app.settings.supabase_url" TO 'https://your-project.supabase.co';
ALTER DATABASE postgres SET "app.settings.service_role_key" TO 'your-service-role-key';
```

## Step 4: Set Up Cron Job

Create a cron job to process the email queue every 5 minutes:

1. Go to Supabase Dashboard → Database → Cron Jobs
2. Click "Create a new cron job"
3. Configure:
   - **Name**: `process-email-queue`
   - **Schedule**: `*/5 * * * *` (every 5 minutes)
   - **Command**:
   ```sql
   SELECT net.http_post(
     url := '<your-supabase-url>/functions/v1/process-email-queue',
     headers := '{"Content-Type": "application/json", "Authorization": "Bearer <your-service-role-key>"}'::jsonb,
     body := '{}'::jsonb
   );
   ```

**Alternative using pg_cron (if available):**

```sql
SELECT cron.schedule(
  'process-email-queue',
  '*/5 * * * *',
  $$
  SELECT net.http_post(
    url := '<your-supabase-url>/functions/v1/process-email-queue',
    headers := '{"Content-Type": "application/json", "Authorization": "Bearer <service-role-key>"}'::jsonb,
    body := '{}'::jsonb
  );
  $$
);
```

## Step 5: Test the System

### Test 1: Manual Email Send

Test that Resend integration works:

```bash
curl -X POST '<your-supabase-url>/functions/v1/send-email' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-service-role-key>" \
  -d '{
    "to": "your-test-email@example.com",
    "subject": "Test Email",
    "html": "<p>This is a test email from Build ABA!</p>"
  }'
```

### Test 2: Manual Campaign Enrollment

Test enrolling a user in a campaign:

```bash
curl -X POST '<your-supabase-url>/functions/v1/enroll-user-in-campaign' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-service-role-key>" \
  -d '{
    "userId": "<test-user-uuid>",
    "campaignId": "00000000-0000-0000-0000-000000000001"
  }'
```

Check the `email_queue` table - you should see 3 pending emails scheduled.

### Test 3: Process Queue Manually

Trigger the queue processor manually:

```bash
curl -X POST '<your-supabase-url>/functions/v1/process-email-queue' \
  -H "Authorization: Bearer <your-service-role-key>"
```

Check your email - you should receive the Day 0 email immediately.

### Test 4: End-to-End User Flow

1. **Create a new test user** in your app (sign up)
2. **Check email_enrollments** - user should be enrolled in Welcome Series
3. **Check email_queue** - 3 emails should be scheduled
4. **Wait for cron** (or trigger manually) - Day 0 email should send
5. **Upgrade user to premium** (change membership tier to 'paid')
6. **Check email_enrollments** - user should now be enrolled in Premium Onboarding too
7. **Check email_queue** - 3 more premium emails should be scheduled

## Email Templates & Personalization

Emails support these personalization tokens:
- `{{firstName}}` - User's first name
- `{{state}}` - User's state from quiz responses
- `{{practiceModel}}` - User's top track (e.g., "Parent Coaching")

## Managing Campaigns

### View Active Campaigns

```sql
SELECT * FROM email_campaigns WHERE status = 'active';
```

### View Campaign Sequences

```sql
SELECT 
  c.name as campaign,
  s.sequence_order,
  s.delay_hours,
  s.subject_template
FROM email_sequences s
JOIN email_campaigns c ON s.campaign_id = c.id
WHERE s.status = 'active'
ORDER BY c.name, s.sequence_order;
```

### View User Enrollments

```sql
SELECT 
  p.email,
  c.name as campaign,
  e.status,
  e.enrolled_at
FROM email_enrollments e
JOIN profiles p ON e.user_id = p.id
JOIN email_campaigns c ON e.campaign_id = c.id
ORDER BY e.enrolled_at DESC;
```

### View Pending Emails

```sql
SELECT 
  p.email,
  c.name as campaign,
  s.subject_template,
  q.scheduled_for,
  q.status
FROM email_queue q
JOIN profiles p ON q.user_id = p.id
JOIN email_sequences s ON q.sequence_id = s.id
JOIN email_campaigns c ON s.campaign_id = c.id
WHERE q.status = 'pending'
ORDER BY q.scheduled_for;
```

### View Sent Emails

```sql
SELECT 
  email_address,
  subject,
  sent_at,
  opened_at
FROM email_logs
ORDER BY sent_at DESC
LIMIT 100;
```

## Monitoring & Troubleshooting

### Check Edge Function Logs

```bash
supabase functions logs process-email-queue
```

### Check Failed Emails

```sql
SELECT * FROM email_queue 
WHERE status = 'failed' 
ORDER BY created_at DESC;
```

### Retry Failed Emails

```sql
UPDATE email_queue 
SET status = 'pending', retry_count = 0, error_message = NULL
WHERE status = 'failed' AND id = '<email-queue-id>';
```

### Pause a Campaign

```sql
UPDATE email_campaigns 
SET status = 'paused' 
WHERE name = 'Welcome Series';
```

### Cancel Pending Emails for a User

```sql
UPDATE email_queue 
SET status = 'cancelled' 
WHERE user_id = '<user-id>' AND status = 'pending';
```

## Adding New Campaigns

To create a new campaign:

1. **Add campaign**:
```sql
INSERT INTO email_campaigns (name, description, trigger_type, status)
VALUES ('New Campaign', 'Description', 'manual', 'active');
```

2. **Add sequences**:
```sql
INSERT INTO email_sequences 
  (campaign_id, sequence_order, delay_hours, subject_template, body_template, status)
VALUES 
  ('<campaign-id>', 1, 0, 'Subject', '<html>Body</html>', 'active');
```

3. **Enroll users manually or via trigger**

## Email Deliverability Best Practices

✅ **Already configured:**
- No tracking pixels (improves deliverability)
- Custom domain (updates.buildaba.com)
- DMARC/SPF/DKIM via Resend

🎯 **Additional recommendations:**
- Keep email list clean (remove bounces)
- Monitor unsubscribe rates
- Use transactional email best practices
- Avoid spam trigger words
- Test emails before sending to full list

## Unsubscribe Handling

Users can unsubscribe via the link in email footers:
- **Marketing only**: `?type=marketing`
- **All emails**: `?type=all`

The `unsubscribe` Edge Function handles this automatically and:
1. Updates `email_preferences` table
2. Cancels pending emails in queue
3. Sets enrollments to `unsubscribed` status

## Next Steps

1. ✅ Deploy Edge Functions
2. ✅ Seed campaigns and sequences
3. ✅ Set up database triggers
4. ✅ Configure cron job
5. ✅ Test the system end-to-end
6. ⏭️ Monitor deliverability in Resend dashboard
7. ⏭️ Create additional campaigns as needed
8. ⏭️ Build admin UI for campaign management (optional)

## Support

- **Resend Dashboard**: https://resend.com/emails
- **Supabase Dashboard**: https://app.supabase.com
- **Edge Function Logs**: `supabase functions logs <function-name>`

---

**Important Notes:**
- Supabase SMTP (support@) is for auth emails (signup, password reset)
- Resend API (hello@) is for campaign emails (welcome, onboarding)
- Both use the same domain (updates.buildaba.com) but different addresses
- This separation keeps auth emails reliable and campaign emails flexible
