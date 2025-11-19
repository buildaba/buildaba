# Enable Password Leak Protection in Supabase

## What This Fixes

The **"Leaked Password Protection Disabled"** warning means Supabase's password breach detection is currently turned off. This feature checks new passwords against databases of known compromised passwords (like HaveIBeenPwned).

**Risk if disabled:** Users could set passwords that have been exposed in data breaches  
**Time to fix:** 30 seconds

---

## How to Enable (3 Steps)

### Step 1: Open Supabase Dashboard
1. Go to [app.supabase.com](https://app.supabase.com/)
2. Select your **Build ABA** project
3. Click **Authentication** in the left sidebar

### Step 2: Navigate to Password Settings
1. Click **Policies** tab at the top
2. Scroll down to the **Password Protection** section

### Step 3: Enable Breach Detection
1. Find the toggle for **"Leaked Password Protection"**
2. Turn it **ON** (should turn green/blue)
3. Settings auto-save (no save button needed)

---

## What This Does

When enabled, Supabase will:
- ✅ Check new passwords against HaveIBeenPwned database during signup
- ✅ Reject passwords that appear in known breaches
- ✅ Force users to choose more secure passwords
- ❌ **Does NOT** check existing user passwords (only new signups/password changes)

**User Impact:** If someone tries to sign up with "Password123" (a commonly breached password), they'll get an error asking them to choose a different password.

---

## Verification

After enabling:
1. Go back to **Advisors** → **Performance** in Supabase
2. Click **Refresh**
3. The "Leaked Password Protection Disabled" warning should be **gone**

---

## Result

Once you:
1. ✅ Run `FIX_FUNCTION_SEARCH_PATH_WARNINGS.sql` (fixes 9 warnings)
2. ✅ Enable Password Leak Protection (fixes 1 warning)

You'll have **0 warnings** in Supabase Performance Advisor! 🎉
