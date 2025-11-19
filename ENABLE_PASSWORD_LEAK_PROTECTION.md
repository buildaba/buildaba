# Enable Password Leak Protection in Supabase

## ⚠️ Pro Plan Required

**This feature requires a Supabase Pro Plan subscription.** If you're on the free tier, you can safely ignore this Performance Advisor warning - it's expected and won't affect your app's functionality.

---

## What This Fixes

The **"Leaked Password Protection Disabled"** warning means Supabase's password breach detection is currently turned off. This feature checks new passwords against databases of known compromised passwords (like HaveIBeenPwned).

**Risk if disabled:** Users could set passwords that have been exposed in data breaches  
**Time to fix:** 30 seconds (if you have Pro Plan)

---

## How to Enable (Pro Plan Users Only)

### Step 1: Open Supabase Dashboard

1. Go to [app.supabase.com](https://app.supabase.com/)
2. Select your **Build ABA** project
3. Click **Authentication** in the left sidebar

### Step 2: Navigate to Password Settings

1. Click **Settings** (NOT Policies - that's the wrong section!)
2. Scroll down to the **Password Security** section

**Quick Link:** `https://supabase.com/dashboard/project/YOUR_PROJECT_ID/auth/providers?provider=Email`

### Step 3: Enable Breach Detection

1. Find the toggle for **"Leaked Password Protection"**
2. Turn it **ON** (should turn green/blue)
3. Settings auto-save (no save button needed)

**Note:** If the toggle is grayed out, you need to upgrade to Pro Plan first.

---

## What This Does

When enabled, Supabase will:

- ✅ Check new passwords against HaveIBeenPwned database during signup
- ✅ Reject passwords that appear in known breaches
- ✅ Force users to choose more secure passwords
- ❌ **Does NOT** check existing user passwords (only new signups/password changes)

**User Impact:** If someone tries to sign up with "Password123" (a commonly breached password), they'll get an error asking them to choose a different password.

---

## For Free Tier Users

If you're on Supabase's free tier:

- ✅ **You can ignore this warning** - it's cosmetic
- ✅ Your app will work perfectly without this feature
- ✅ You can still implement strong password requirements in your app code
- ❌ This toggle requires Pro Plan to enable

**Alternative:** Enforce password complexity rules in your signup form (minimum length, character requirements, etc.)

---

## Verification

After enabling (Pro Plan users):

1. Go back to **Advisors** → **Performance** in Supabase
2. Click **Refresh**
3. The "Leaked Password Protection Disabled" warning should be **gone**

---

## Result

Once you run `FIX_FUNCTION_SEARCH_PATH_WARNINGS.sql`, your Performance Advisor warnings will be significantly reduced:

**Free Tier:**

- Function warnings: Fixed ✅
- Password leak warning: Expected (requires Pro Plan)

**Pro Plan:**

- Function warnings: Fixed ✅
- Password leak warning: Fixed ✅ (after enabling toggle)
- **Total: 0 warnings** 🎉
