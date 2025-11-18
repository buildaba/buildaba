# Practice Launch Assistant - Database Migration Guide

This guide explains how to set up the database tables and seed data for the Practice Launch Assistant feature.

## Overview

The Practice Launch Assistant adds three new database tables:

- **compliance_content**: State-specific setup guides and compliance checklists
- **practice_setup_profile**: User progress tracking and personalization
- **affiliate_tracking**: Click and conversion tracking for partner referrals

## Migration Steps

### Step 1: Run the Table Creation Migration

1. Open your Supabase dashboard at https://supabase.com/dashboard
2. Navigate to your Build ABA project
3. Click on "SQL Editor" in the left sidebar
4. Click "+ New query"
5. Copy the contents of `database_migrations/create_launch_assistant_tables.sql`
6. Paste into the SQL editor
7. Click "Run" (or press Cmd/Ctrl + Enter)

**Expected Result:** You should see a success message. The following will be created:

- 3 new tables with Row-Level Security enabled
- RLS policies for secure data access
- Triggers for automatic timestamp updates and state syncing
- Indexes for optimal query performance

### Step 2: Seed Florida Compliance Content

1. In the Supabase SQL Editor, create a new query
2. Copy the contents of `database_migrations/seed_florida_compliance_content.sql`
3. Paste into the SQL editor
4. Click "Run"

**Expected Result:** You should see 5 rows inserted (one for each category):

- LLC Formation
- Business Banking
- Insurance Coverage
- BCBA Licensing
- Telehealth Compliance

### Step 3: Verify the Migration

Run this query to verify everything is set up correctly:

```sql
-- Check table creation
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('compliance_content', 'practice_setup_profile', 'affiliate_tracking');

-- Check Florida content was seeded
SELECT category, title
FROM compliance_content
WHERE state = 'FL';

-- Verify RLS policies are enabled
SELECT tablename, policyname
FROM pg_policies
WHERE tablename IN ('compliance_content', 'practice_setup_profile', 'affiliate_tracking');
```

**Expected Output:**

- 3 tables in the first query
- 5 rows (categories) in the second query
- Multiple RLS policies in the third query

## How It Works

### Database Schema

**compliance_content**

- Stores state-specific setup guides with JSON content
- Includes affiliate partner links and commission details
- Supports content versioning for updates
- Status field for active/archived content

**practice_setup_profile**

- One row per user tracking their setup progress
- `completed_steps` array stores step IDs as user checks them off
- `state` field auto-syncs from quiz_responses
- `custom_notes` for user personalization

**affiliate_tracking**

- Tracks every affiliate link click
- Supports anonymous clicks (user_id can be NULL)
- Marks conversions when users complete signup/purchase
- Stores commission values for reporting

### Automatic Features

1. **State Auto-Sync**: When a user selects their state in the quiz, it automatically populates their practice_setup_profile
2. **Timestamp Updates**: All tables automatically update `updated_at` on modifications
3. **Anonymous Tracking**: Users can click affiliate links before signing up, and conversions can be attributed later

### Security (RLS Policies)

- **compliance_content**: Anyone can read active content (public data)
- **practice_setup_profile**: Users can only see/edit their own profile
- **affiliate_tracking**: Users can see their own clicks; anyone can create tracking records

## Adding Content for Other States

To add content for a new state (e.g., Texas):

```sql
INSERT INTO compliance_content (
  state,
  category,
  title,
  content_json,
  affiliate_links,
  last_verified_date
) VALUES (
  'TX',
  'llc_formation',
  'Texas LLC Formation Guide',
  '{
    "steps": [
      {
        "id": "tx_llc_1",
        "title": "Search business name",
        "description": "Check Texas SOS database",
        "url": "https://www.sos.state.tx.us/corp/sosda/",
        "estimated_time": "15 minutes",
        "cost": "$0",
        "required": true
      }
    ]
  }',
  '{
    "zenbusiness": {
      "url": "https://www.zenbusiness.com/?ref=buildaba",
      "description": "Professional LLC formation service",
      "commission_type": "Per sale",
      "estimated_commission": "$100-$150"
    }
  }',
  CURRENT_DATE
);
```

## Troubleshooting

### Error: "relation already exists"

**Solution:** The tables are already created. Skip Step 1 and proceed to Step 2.

### Error: "duplicate key value violates unique constraint"

**Solution:** The Florida content is already seeded. This is fine - you can skip Step 2.

### RLS Policy Errors During SELECT

**Solution:** Make sure you're authenticated in your app. RLS policies restrict access based on user authentication.

### Content Not Showing in UI

**Solution:**

1. Verify the content was inserted: `SELECT * FROM compliance_content WHERE state = 'FL';`
2. Check browser console for errors
3. Ensure you selected Florida (FL) in the quiz

## Next Steps

After running the migrations:

1. Take the quiz at `/quiz` and select Florida as your state
2. Visit `/launch-assistant` to see your personalized setup checklist
3. Check off steps as you complete them
4. Click affiliate links to track conversions

## Support

If you encounter issues:

1. Check the browser console for error messages
2. Verify your Supabase connection is working
3. Ensure you have the latest code from the repository
4. Review the RLS policies to ensure your user has access
