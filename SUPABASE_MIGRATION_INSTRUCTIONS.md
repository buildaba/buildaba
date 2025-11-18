# 🔐 Database Security & Schema Fix - INSTRUCTIONS

## ⚠️ CRITICAL: Read Before Running

This migration fixes **severe security vulnerabilities** in your database that allow users to manipulate other users' data. Run this as soon as possible.

---

## 📋 What This Migration Fixes

1. **🔴 CRITICAL SECURITY**: RLS policy bypass - users could write to other users' data
2. **Cross-user data manipulation** in CEU tracker
3. **Missing production tables** that will break fresh deployments
4. **Performance indexes** for faster queries

---

## 🚀 Step-by-Step Instructions

### Step 1: Access Supabase SQL Editor

1. Go to your Supabase Dashboard: https://app.supabase.com
2. Select your **Build ABA** project
3. Click **SQL Editor** in the left sidebar
4. Click **New Query** button

### Step 2: Copy & Paste Migration

1. Open the file: `supabase/migrations/006_security_and_schema_fixes.sql`
2. Copy the **entire contents** of the file
3. Paste it into the SQL Editor in Supabase
4. Review the SQL (it has comments explaining each section)

### Step 3: Run the Migration

1. Click the **Run** button (or press Ctrl+Enter / Cmd+Enter)
2. Wait for completion (should take 5-10 seconds)
3. You should see: **Success. No rows returned**

### Step 4: Verify It Worked

Run this verification query in the SQL Editor:

```sql
-- Check that all policies now have WITH CHECK clauses
SELECT
  tablename,
  policyname,
  cmd,
  CASE
    WHEN with_check IS NOT NULL THEN '✓ Secure'
    WHEN cmd IN ('INSERT', 'UPDATE', 'ALL') THEN '✗ VULNERABLE'
    ELSE 'N/A'
  END as status
FROM pg_policies
WHERE schemaname = 'public'
  AND cmd IN ('INSERT', 'UPDATE', 'ALL')
ORDER BY tablename, policyname;
```

**Expected result**: All policies should show `✓ Secure` in the status column.

### Step 5: Check for Errors (If Any)

If you see any errors:

1. **"relation already exists"** - This is OK, it means the table already existed
2. **"policy already exists"** - This is OK, the DROP IF EXISTS will handle it
3. **Any other error** - Screenshot it and let me know

---

## 🔄 If Something Goes Wrong (Rollback)

I've created a rollback migration: `supabase/migrations/006_rollback.sql`

To rollback:

1. Open that file
2. Copy the contents
3. Paste into Supabase SQL Editor
4. Click Run

**Note**: The rollback restores the previous (insecure) state. Only use this if the migration causes issues.

---

## ✅ Post-Migration Checklist

After running the migration:

- [ ] Verification query shows all policies are secure
- [ ] Your app still works normally
- [ ] Users can sign up and log in
- [ ] Quiz results still save
- [ ] CEU tracker works (if you've been testing it)

---

## 📊 What Changed in Your Database

### Security Changes:

- **16 RLS policies** updated with proper `WITH CHECK` clauses
- **1 trigger** added to prevent cross-user CEU manipulation

### New Tables Created:

- `quiz_results` - Stores quiz completion data
- `practice_setup_profile` - User practice setup information
- `affiliate_tracking` - Tracks affiliate link clicks/conversions
- `compliance_content` - State-specific compliance information

### Performance Improvements:

- **11 new indexes** added for faster queries
- Optimized lookup for state/category in compliance content

---

## 🤔 FAQ

**Q: Will this affect my existing data?**
A: No, this only changes security policies and adds new tables. Your existing data is untouched.

**Q: Do I need to restart my app?**
A: No, the database changes take effect immediately. Your app will automatically use the new policies.

**Q: Can I run this multiple times?**
A: Yes, the migration is idempotent (safe to run multiple times). It uses `IF NOT EXISTS` and `DROP IF EXISTS`.

**Q: How long will this take?**
A: 5-10 seconds. Your database will remain available during the migration.

---

## 📞 Need Help?

If you see any errors or unexpected behavior after running the migration, send me:

1. Screenshot of the error
2. Which step you were on
3. What happened

I'll help you fix it immediately.
