# Build ABA Email Automation Setup Guide

## System Overview

Your email automation system is **95% complete**! Here's what's already done:

✅ All database tables created (campaigns, sequences, enrollments, queue, logs, preferences)  
✅ RPC functions deployed (enroll_user_in_campaign, enroll_in_onboarding)  
✅ Edge Functions deployed (send-email, process-email-queue)  
✅ AgentMail integration configured

## What's Missing (5-Minute Setup)

### Step 1: Seed Email Campaigns & Sequences

The campaigns and sequences need to be added to your database. Here's how:

1. **Go to your Supabase Dashboard**: https://supabase.com/dashboard/project/zunkcnvoalnibzeiogiw
2. **Click "SQL Editor"** in the left sidebar
3. **Click "New Query"**
4. **Copy and paste** the SQL below
5. **Click "Run"**

```sql
-- Seed email campaigns
INSERT INTO public.email_campaigns (name, description, trigger_type, status)
VALUES
  ('7-Day Onboarding', 'Post-signup onboarding sequence to activate new users and drive conversion', 'signup', 'active'),
  ('Premium Feature Click', 'Conversion sequence triggered when free users click locked premium features', 'premium_click', 'active'),
  ('Re-engagement', '7+ day inactive user re-engagement campaign', 'inactivity', 'paused')
ON CONFLICT (name) DO NOTHING;

-- Seed 7-Day Onboarding sequences
DO $$
DECLARE
  v_campaign_id UUID;
BEGIN
  SELECT id INTO v_campaign_id FROM public.email_campaigns WHERE name = '7-Day Onboarding';

  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES
    (v_campaign_id, 1, 0, 'Your {{practice_model}} blueprint is ready 🎯', 'ONBOARDING_DAY_0', '["first_name", "practice_model", "state"]'::jsonb, 'active'),
    (v_campaign_id, 2, 24, 'Most BCBAs skip this step (don''t make that mistake)', 'ONBOARDING_DAY_1', '["first_name", "state"]'::jsonb, 'active'),
    (v_campaign_id, 3, 48, 'Set these up NOW (before client #1)', 'ONBOARDING_DAY_2', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 4, 72, 'The {{practice_model}} revenue playbook', 'ONBOARDING_DAY_3', '["first_name", "practice_model"]'::jsonb, 'active'),
    (v_campaign_id, 5, 96, 'Real BCBA case study: $120K in 6 months', 'ONBOARDING_DAY_4', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 6, 120, 'You''re missing out on these premium tools', 'ONBOARDING_DAY_5', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 7, 144, 'Last call: Unlock your full practice toolkit', 'ONBOARDING_DAY_6', '["first_name"]'::jsonb, 'active')
  ON CONFLICT (campaign_id, sequence_order) DO NOTHING;
END $$;

-- Seed Premium Feature Click sequences
DO $$
DECLARE
  v_campaign_id UUID;
BEGIN
  SELECT id INTO v_campaign_id FROM public.email_campaigns WHERE name = 'Premium Feature Click';

  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES
    (v_campaign_id, 1, 0, 'Unlock {{feature_name}} + 50+ premium tools', 'PREMIUM_CLICK_0', '["first_name", "feature_name"]'::jsonb, 'active'),
    (v_campaign_id, 2, 48, 'See what Premium members get (vs. Free)', 'PREMIUM_CLICK_1', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 3, 96, 'Limited time: Premium access for early adopters', 'PREMIUM_CLICK_2', '["first_name"]'::jsonb, 'active')
  ON CONFLICT (campaign_id, sequence_order) DO NOTHING;
END $$;

SELECT 'Campaigns seeded successfully!' as status;
```

### Step 2: Set Up Cron Job (Process Email Queue)

The `process-email-queue` Edge Function is deployed, but needs to run every minute to send emails. Choose ONE option:

#### Option A: Supabase pg_cron (Recommended - Best for Production)

1. Go to **Supabase Dashboard > Database > Extensions**
2. Enable **pg_cron** extension
3. Go to **SQL Editor** and run:

```sql
-- Enable pg_net for HTTP requests
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Create function to call Edge Function
CREATE OR REPLACE FUNCTION cron_process_email_queue()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_request_id bigint;
BEGIN
  SELECT net.http_post(
    url := 'https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
    ),
    body := '{}'::jsonb
  ) INTO v_request_id;
END;
$$;

-- Schedule to run every minute
SELECT cron.schedule(
  'process-email-queue-every-minute',
  '* * * * *',
  $$SELECT cron_process_email_queue();$$
);
```

4. **Set service role key** in Supabase Dashboard:
   - Go to **Database > Settings > Vault**
   - Add secret: `service_role_key` = (your service role key from Settings > API)

#### Option B: External Cron Service (Simplest - 2 Minutes)

⚠️ **SECURITY WARNING**: This option requires your SERVICE_ROLE_KEY, which has full database access. Only use trusted cron services and NEVER commit this key to your repository or share it publicly.

1. Go to https://cron-job.org/en/ (or https://easycron.com/)
2. Create a free account
3. Add a new cron job:
   - **URL**: `https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue`
   - **Schedule**: Every 1 minute (`* * * * *`)
   - **HTTP Method**: POST
   - **Headers**:
     - `Authorization`: `Bearer {YOUR_SERVICE_ROLE_KEY}` (from Supabase Settings > API > service_role - keep this secret!)
     - `Content-Type`: `application/json`
4. Save and enable

#### Option C: Replit Workflow (Quick Test)

⚠️ **SECURITY WARNING**: This option requires your SUPABASE_SERVICE_ROLE_KEY environment variable. Ensure this secret is stored securely in Replit Secrets (not hardcoded in files) as it grants full database access.

Run this command to start a cron workflow:

```bash
while true; do
  curl -X POST "https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue" \
    -H "Authorization: Bearer ${SUPABASE_SERVICE_ROLE_KEY}" \
    -H "Content-Type: application/json" \
    -d '{}'
  sleep 60
done
```

### Step 3: Test the System

1. **Run the test script**:

   ```bash
   node test-email-system.js
   ```

2. **Sign up at your app** (complete the quiz to trigger onboarding enrollment)

3. **Check the email queue**:

   - Go to Supabase Dashboard > Table Editor > `email_queue`
   - You should see 7 emails scheduled (Day 0-6)

4. **Wait 1 minute** for the cron job to process the queue

5. **Check email logs**:

   - Go to Supabase Dashboard > Table Editor > `email_logs`
   - You should see sent emails

6. **Check AgentMail inbox**:
   - Go to your AgentMail dashboard
   - Check `onboarding@buildaba.com` inbox for sent messages

## How It Works

```
User signs up → enroll_in_onboarding() RPC called
                      ↓
                Creates enrollment in email_enrollments table
                      ↓
                Populates email_queue with 7 scheduled emails
                      ↓
                Cron job runs every minute
                      ↓
                process-email-queue Edge Function reads queue
                      ↓
                Calls send-email for each due email
                      ↓
                send-email calls AgentMail API
                      ↓
                Email sent via onboarding@buildaba.com
                      ↓
                Logged in email_logs table
```

## Email Campaigns

### 7-Day Onboarding (Trigger: Signup)

1. **Day 0** (Immediate): "Your {{practice_model}} blueprint is ready 🎯"
2. **Day 1** (24h): "Most BCBAs skip this step (don't make that mistake)"
3. **Day 2** (48h): "Set these up NOW (before client #1)"
4. **Day 3** (72h): "The {{practice_model}} revenue playbook"
5. **Day 4** (96h): "Real BCBA case study: $120K in 6 months"
6. **Day 5** (120h): "You're missing out on these premium tools"
7. **Day 6** (144h): "Last call: Unlock your full practice toolkit"

### Premium Feature Click (Trigger: Premium feature click)

1. **Immediate**: "Unlock {{feature_name}} + 50+ premium tools"
2. **48h**: "See what Premium members get (vs. Free)"
3. **96h**: "Limited time: Premium access for early adopters"

## Monitoring & Analytics

- **email_enrollments**: Track who's enrolled in which campaigns
- **email_queue**: See upcoming scheduled emails
- **email_logs**: View all sent emails + engagement metrics
- **email_preferences**: Manage unsubscribes

## Troubleshooting

### No emails in queue after signup

- Check `email_enrollments` table - enrollment should exist
- Check `email_campaigns` table - campaigns should be seeded
- Check browser console for RPC errors

### Emails stuck in "pending" status

- Cron job not running - set up Option A, B, or C above
- Check Edge Function logs in Supabase Dashboard > Functions > process-email-queue

### AgentMail errors

- Verify inbox `onboarding@buildaba.com` exists in AgentMail dashboard
- Check AgentMail API key is set correctly in Replit Secrets
- Check send-email Edge Function logs for API errors

## Cost Estimates

- **AgentMail**: ~$3/month for 1,000 emails (current plan)
- **Supabase Edge Functions**: ~$0.30/1,000 emails sent
- **Total**: ~$3-4/month for moderate usage (100-200 signups/month)

## Next Steps

1. ✅ Seed campaigns (Step 1 above)
2. ✅ Set up cron job (Step 2 above)
3. ✅ Test with a real signup
4. 📧 Customize email templates in `src/lib/email/templates.js`
5. 📊 Monitor conversion rates in `email_logs` table
6. 🎨 Add more campaigns (re-engagement, premium conversion)
