# Email System Testing - Next Steps

## ✅ What's Done

- ✅ AgentMail connection set up in Replit with your API key
- ✅ Database migrations (you're deploying these now)

## 📋 Step-by-Step Testing Guide

### Step 1: Get Your Replit Environment Variables

You need two environment variables to allow the Edge Function to access your AgentMail credentials. Run this in your Replit shell:

```bash
echo "REPLIT_CONNECTORS_HOSTNAME: $REPLIT_CONNECTORS_HOSTNAME"
echo "REPL_IDENTITY: $REPL_IDENTITY"
```

**Save these values** - you'll need them in Step 3.

---

### Step 2: Deploy the Edge Function to Supabase

1. **Install Supabase CLI** (if not already installed):

   ```bash
   npm install -g supabase
   ```

2. **Login to Supabase**:

   ```bash
   supabase login
   ```

3. **Link your project**:

   ```bash
   supabase link --project-ref zunkcnvoalnibzeiogiw
   ```

4. **Deploy the send-email function**:
   ```bash
   supabase functions deploy send-email
   ```

---

### Step 3: Set Supabase Secrets

Set the Replit environment variables from Step 1 as Supabase secrets:

```bash
supabase secrets set REPLIT_CONNECTORS_HOSTNAME=<value_from_step_1>
supabase secrets set REPL_IDENTITY=<value_from_step_1>
```

These secrets allow your Edge Function to securely fetch the AgentMail API key from Replit's connector system.

---

### Step 4: Manual Test - Send Your First Email

Now let's test the system by manually creating an email in the queue and sending it.

**4a. Create a test user profile** (if you don't have one):

Run this in Supabase SQL Editor:

```sql
-- Check if you have a user profile
SELECT id, email FROM auth.users LIMIT 1;
```

Copy the `id` from the result - you'll use it below.

**4b. Insert a test email into the queue**:

```sql
-- Replace YOUR_USER_ID with the id from step 4a
INSERT INTO email_queue (
  user_id,
  enrollment_id,
  sequence_id,
  recipient_email,
  subject,
  body,
  scheduled_for,
  status
) VALUES (
  'YOUR_USER_ID',
  NULL,
  NULL,
  'your-test-email@gmail.com',  -- Put your real email here to receive the test
  'Test Email from Build ABA',
  '<html><body><h1>Hello!</h1><p>This is a test email from your Build ABA email system.</p><p>If you receive this, your email automation is working! 🎉</p></body></html>',
  NOW(),
  'pending'
) RETURNING id;
```

Copy the returned `id` - this is your `queue_id`.

**4c. Manually invoke the send-email function**:

Go to your Supabase Dashboard → Edge Functions → `send-email` → click "Invoke"

Use this JSON body (replace `QUEUE_ID` with the id from 4b):

```json
{
  "queueId": "QUEUE_ID",
  "to": "your-test-email@gmail.com",
  "subject": "Test Email from Build ABA",
  "body": "<html><body><h1>Hello!</h1><p>This is a test email from your Build ABA email system.</p><p>If you receive this, your email automation is working! 🎉</p></body></html>"
}
```

**4d. Check the results**:

1. **Check your email inbox** - you should receive the test email within 1-2 minutes
2. **Check the queue status** in Supabase:

   ```sql
   SELECT * FROM email_queue ORDER BY created_at DESC LIMIT 5;
   ```

   Status should be `sent` with a `sent_at` timestamp

3. **Check the email logs**:
   ```sql
   SELECT * FROM email_logs ORDER BY sent_at DESC LIMIT 5;
   ```
   You should see a log entry with the AgentMail message ID

---

### Step 5: Test End-to-End Signup Flow

Once the manual test works, test the full signup flow:

1. Go to your Build ABA website
2. Complete the quiz
3. Sign up with a test email
4. Check the database:

   ```sql
   -- Verify enrollment was created
   SELECT * FROM email_enrollments ORDER BY created_at DESC LIMIT 1;

   -- Verify queue items were created
   SELECT * FROM email_queue WHERE user_id = (
     SELECT user_id FROM email_enrollments ORDER BY created_at DESC LIMIT 1
   );
   ```

You should see:

- 1 enrollment in the "7-Day Onboarding" campaign
- 7 email queue items (one for each day)
- The Day 0 email scheduled for `NOW()`

**Note**: The email won't actually send yet because the queue processor isn't automated. That's the next step!

---

## 🚧 What Comes Next

After testing the manual flow above, you'll need to:

1. **Build the queue processor Edge Function** - This will automatically process pending emails
2. **Set up a Supabase cron job** - Run the processor every 15 minutes
3. **Test the full automated sequence** - Signup → receive Day 0 immediately → Day 1-7 send on schedule

---

## 🆘 Troubleshooting

**Edge Function fails with "AgentMail not connected":**

- Double-check the Supabase secrets are set correctly (Step 3)
- Verify the values match exactly from Step 1

**Email doesn't arrive:**

- Check Supabase Edge Function logs for errors
- Verify your AgentMail inbox domain is verified
- Check spam folder

**Database errors:**

- Make sure all 3 migrations ran successfully
- Check for RLS policy issues (should allow authenticated users)

---

## 📊 Expected Timeline

- **Step 1**: 1 minute
- **Step 2**: 5 minutes (CLI setup + deployment)
- **Step 3**: 1 minute (set secrets)
- **Step 4**: 5-10 minutes (manual testing)
- **Step 5**: 5 minutes (signup flow verification)

**Total**: ~20-25 minutes to have your first test email sent! 🚀
