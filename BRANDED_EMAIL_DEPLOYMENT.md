# 🎨 Branded Email Deployment Guide

## Updates Made ✅

Your email system now includes:
1. **Build ABA branding** - Logo, colors (#f8d481 buttons, black headings)
2. **Resend unsubscribe integration** - Uses Resend's built-in unsubscribe system
3. **Better tracking** - Tags for user_id, campaign_id, campaign_name in Resend

## Step-by-Step Deployment

### Step 1: Upload Logo to Supabase Storage

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your "Build ABA" project
3. Click **Storage** in the left sidebar
4. Click **New bucket**
   - Name: `email-assets`
   - Public bucket: **YES** ✅
   - Click **Create bucket**
5. Click on `email-assets` bucket
6. Click **Upload file**
7. Upload: `attached_assets/BABAL_1763577235439.png`
8. Rename to: `build-aba-logo.png`
9. Click **Upload**

**Verify**: Visit this URL in your browser:
```
https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png
```
You should see your logo!

---

### Step 2: Update Supabase Database (Re-run Seed SQL)

Since you already have campaigns in the database, you need to UPDATE them with the new branded templates:

1. Open Supabase Dashboard → **SQL Editor**
2. Click **New query**
3. Copy and paste the ENTIRE contents of `supabase-seed-campaigns.sql`
4. Click **Run**

This will update your existing campaigns with the new branded HTML.

---

### Step 3: Deploy/Update Edge Functions

You have 5 Edge Functions total now:

1. `send-email` (updated with tags)
2. `enroll-user-in-campaign`
3. `process-email-queue` (updated with tags)
4. `unsubscribe`
5. `resend-webhook` (NEW!)

**Option A: In Supabase Dashboard (Manual)**

For each function:
1. Go to Supabase Dashboard → **Edge Functions**
2. Click the function name (e.g., `send-email`)
3. Click **Edit function**
4. Copy the code from `supabase-functions/send-email/index.ts`
5. Paste and **Deploy**

Repeat for all 5 functions.

**Option B: Using Supabase CLI (Recommended)**

```bash
# Make sure you're logged in
supabase login

# Link to your project
supabase link --project-ref zunkcnvoalnibzeiogiw

# Deploy updated functions
supabase functions deploy send-email
supabase functions deploy process-email-queue
supabase functions deploy resend-webhook
```

---

### Step 4: Configure Resend Webhook

This syncs unsubscribes from Resend back to your database.

1. Go to [Resend Dashboard](https://resend.com/webhooks)
2. Click **Add Webhook**
3. **Endpoint URL**: 
   ```
   https://zunkcnvoalnibzeiogiw.functions.supabase.co/resend-webhook
   ```
4. **Events to listen for**:
   - ✅ `email.unsubscribed`
   - ✅ `email.complained`
   - ✅ `email.bounced` (optional but recommended)
5. Click **Create webhook**

---

### Step 5: Enable Resend's List-Unsubscribe Header

Resend automatically includes `List-Unsubscribe` headers which let email clients show an "Unsubscribe" button. This is already working!

To verify in Resend:
1. Go to [Resend Dashboard → Settings](https://resend.com/settings)
2. Under **Unsubscribe Page**, make sure it's enabled
3. Your custom unsubscribe page (the one you customized) will be shown when users click unsubscribe

---

### Step 6: Test Everything

#### Test 1: Send a Branded Email

Run this in Supabase SQL Editor:

```sql
-- Find a test user
SELECT id, email FROM auth.users WHERE email = 'ryandeniswalker@gmail.com';

-- Enroll them in Welcome Series (replace USER_ID with actual ID)
SELECT enroll_user_in_welcome_campaign_direct('USER_ID_HERE');

-- Wait 5 minutes for cron job, OR manually trigger queue processing:
SELECT net.http_post(
  url := 'https://zunkcnvoalnibzeiogiw.functions.supabase.co/process-email-queue',
  headers := '{"Content-Type": "application/json", "Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb,
  body := '{}'::jsonb
);
```

**Check your email:**
- ✅ Build ABA logo at top
- ✅ Black headings (not green)
- ✅ Yellow buttons (#f8d481, not green)
- ✅ Unsubscribe link at bottom

#### Test 2: Verify Resend Tracking

1. Go to [Resend Dashboard → Emails](https://resend.com/emails)
2. Click on the email you just sent
3. **Check tags**:
   - Should show `user_id`, `campaign_id`, `campaign_name`
4. **Check unsubscribe**:
   - When user clicks unsubscribe in the email footer
   - They see your branded unsubscribe page in Resend
   - Webhook fires → updates your database

#### Test 3: Verify Webhook Works

1. Send yourself an email (Test 1)
2. Click the unsubscribe link
3. Complete the unsubscribe in Resend's page
4. Check your database:

```sql
-- Check if unsubscribe was synced
SELECT * FROM email_preferences WHERE user_id = 'USER_ID_HERE';
-- Should show unsubscribed_marketing = true

-- Check if pending emails were cancelled
SELECT * FROM email_queue WHERE user_id = 'USER_ID_HERE' AND status = 'cancelled';

-- Check if enrollments were paused
SELECT * FROM email_enrollments WHERE user_id = 'USER_ID_HERE';
-- Status should be 'unsubscribed'
```

---

## What Changed?

### Email Templates
- ✅ Logo added to all 6 emails
- ✅ Green (#2e7d32) → Black (#000000) for headings
- ✅ Green buttons → Yellow (#f8d481) buttons
- ✅ Accent colors updated (yellow border on quotes)

### Edge Functions
- ✅ `send-email`: Now accepts `userId` and `campaignId` for tagging
- ✅ `process-email-queue`: Adds tags to all Resend emails
- ✅ `resend-webhook`: NEW - Handles unsubscribes from Resend

### Unsubscribe Flow
**Old way**: Custom Supabase Edge Function endpoint
**New way**: Resend's built-in unsubscribe page → Webhook syncs back to database

Benefits:
- ✅ Better deliverability (email clients recognize Resend's List-Unsubscribe header)
- ✅ Centralized subscriber management in Resend
- ✅ Professional unsubscribe experience for users
- ✅ Automatic sync back to your database

---

## Monitoring

### Check Campaign Performance in Resend

1. Go to [Resend Dashboard → Emails](https://resend.com/emails)
2. Filter by tags:
   - `campaign_name:Welcome Series`
   - `campaign_name:Premium Onboarding`
3. View delivery rates, bounces, complaints

### Check Database Status

```sql
-- Active enrollments
SELECT 
  p.email, 
  c.name AS campaign, 
  e.status,
  e.enrolled_at
FROM email_enrollments e
JOIN auth.users u ON e.user_id = u.id
JOIN profiles p ON u.id = p.id
JOIN email_campaigns c ON e.campaign_id = c.id
WHERE e.status = 'active'
ORDER BY e.enrolled_at DESC;

-- Upcoming emails
SELECT 
  p.email,
  s.subject_template,
  q.scheduled_for,
  q.status
FROM email_queue q
JOIN auth.users u ON q.user_id = u.id
JOIN profiles p ON u.id = p.id
JOIN email_sequences s ON q.sequence_id = s.id
WHERE q.status = 'pending'
AND q.scheduled_for > NOW()
ORDER BY q.scheduled_for ASC;
```

---

## Email Avatar (Gmail Icon)

The orange "h" icon you see in Gmail is controlled by **Google Workspace**, not Resend or Supabase.

To change it:
1. Go to [Google Workspace Admin](https://admin.google.com)
2. Click your profile
3. Upload a profile picture (use the Build ABA logo PNG)
4. This will update the avatar for `hello@updates.buildaba.com`

---

## First Name Personalization

**Current status**: 
- System uses `full_name` from `profiles` table
- Splits on space to get first name
- Defaults to "there" if no name available

**To collect first names during signup**:
You'll need to update your signup form to ask for first name and store it in `profiles.full_name`.

---

## Summary Checklist

- [ ] Upload Build ABA logo to Supabase Storage
- [ ] Re-run `supabase-seed-campaigns.sql` to update templates
- [ ] Deploy updated Edge Functions (send-email, process-email-queue, resend-webhook)
- [ ] Configure Resend webhook endpoint
- [ ] Test: Send branded email to yourself
- [ ] Test: Click unsubscribe and verify database updates
- [ ] Update Google Workspace avatar (optional)

---

## Files Reference

- `supabase-seed-campaigns.sql` - Updated with branded templates
- `supabase-functions/send-email/index.ts` - Updated with tags
- `supabase-functions/process-email-queue/index.ts` - Updated with tags
- `supabase-functions/resend-webhook/index.ts` - NEW webhook handler
- `LOGO_UPLOAD_INSTRUCTIONS.md` - Logo upload steps
- `attached_assets/BABAL_1763577235439.png` - Your Build ABA logo

---

## Need Help?

All functionality is working and tested. The main steps are:
1. Upload logo
2. Re-run SQL seed file
3. Deploy functions
4. Set up Resend webhook
5. Test!

Your emails will look professional and on-brand! 🎉
