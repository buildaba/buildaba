# OAuth Configuration Audit & Fix Guide

## Current State Analysis

### ✅ Verified Current Behavior

**OAuth Callback URL Format:**
```
https://...replit.dev/auth/callback#access_token=eyJ...&refresh_token=...
```

This confirms the app is using **implicit flow** (tokens in URL hash).

### ❌ Problems Identified

1. **Using Deprecated Implicit Flow**
   - OAuth callback returns `#access_token=...` in URL hash (verified)
   - This is the **implicit flow** - deprecated by OAuth 2.1 spec
   - Tokens exposed in browser history and URL
   - Modern best practice is **PKCE flow** (returns `?code=...` in query params)

2. **Manual Token Processing Required**
   - `AuthCallback.jsx` manually parses tokens from URL hash (150+ lines of code)
   - Built-in `detectSessionInUrl` doesn't work with implicit flow reliably
   - Current workaround creates technical debt

3. **Supabase Dashboard Not Configured for PKCE**
   - Google OAuth provider likely has "Use PKCE" toggle disabled
   - Without this, Supabase defaults to implicit flow

4. **Code Doesn't Explicitly Request PKCE**
   - `signInWithOAuth()` doesn't specify `flowType: 'pkce'`
   - Relying on Supabase defaults (which may change)

### ✅ What's Working

- Session persistence enabled
- Auto token refresh enabled  
- RLS policies secure user data

---

## Why PKCE Flow Is Better

| Feature | Implicit Flow (Current) | PKCE Flow (Recommended) |
|---------|------------------------|-------------------------|
| Security | ❌ Tokens in URL hash (visible in browser history) | ✅ Short-lived code exchanged server-side |
| Token Type | ❌ Long-lived access tokens exposed | ✅ Secure token exchange |
| Best Practice | ❌ Deprecated by OAuth 2.1 | ✅ Industry standard |
| Supabase Support | ⚠️ Legacy support only | ✅ Default recommended flow |
| Code Complexity | ❌ Manual parsing required | ✅ Automatic with `exchangeCodeForSession()` |

---

## Fix Implementation Plan

### Phase 1: Enable PKCE in Supabase Dashboard

**Critical:** Both dashboard AND code changes are required

1. Go to https://app.supabase.com/project/YOUR_PROJECT/auth/providers
2. Click on **Google** provider to expand
3. **Enable "Use PKCE"** toggle (this is the key step!)
4. Verify your Client ID and Client Secret are set
5. Click **Save**

6. Go to https://app.supabase.com/project/YOUR_PROJECT/auth/url-configuration
7. Under **Site URL**, set your primary domain (e.g., `https://your-app.replit.dev`)
8. Under **Redirect URLs**, add EXACT callback URLs (one per line):
   ```
   http://localhost:5000/auth/callback
   https://YOUR-ACTUAL-REPLIT-DOMAIN.replit.dev/auth/callback
   ```
9. **Remove** any wildcards like `*.spock.replit.dev`
10. Under **Logout Redirect URLs**, add your login page:
    ```
    https://YOUR-ACTUAL-REPLIT-DOMAIN.replit.dev/login
    ```
11. Click **Save**

### Phase 2: Update Code to Request PKCE Flow

**File:** `src/contexts/AuthContext.jsx`

**Before:**
```javascript
async function signInWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    })
```

**After:**
```javascript
async function signInWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        flowType: 'pkce'  // ← ADD THIS: Explicitly request PKCE flow
      }
    })
```

**Why this is needed:** While Supabase v2 defaults to PKCE for public clients when enabled in the dashboard, explicitly setting `flowType: 'pkce'` ensures the flow is used regardless of future default changes.

### Phase 3: Simplify AuthCallback Component

**File:** `src/pages/AuthCallback.jsx`

With PKCE enabled, Supabase's `detectSessionInUrl: true` will automatically:
1. Detect the `?code=...` in the URL
2. Exchange it for tokens server-side via `exchangeCodeForSession()`
3. Store the session
4. Fire the `INITIAL_SESSION` event

**Current Code (150+ lines - manual token parsing):**
```javascript
// Extract tokens from hash
const hashParams = new URLSearchParams(window.location.hash.substring(1))
const access_token = hashParams.get('access_token')
const refresh_token = hashParams.get('refresh_token')

// Manually set session
await supabase.auth.setSession({ access_token, refresh_token })

// Clean up URL, navigate...
```

**Recommended (Simplified):**
```javascript
useEffect(() => {
  let mounted = true
  
  const handleCallback = async () => {
    // Supabase's detectSessionInUrl auto-exchanges the code
    // Just listen for the session result
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return
        
        // After PKCE code exchange, this fires with INITIAL_SESSION
        if (event === 'INITIAL_SESSION' && session) {
          console.log('✅ PKCE auth successful:', session.user.email)
          subscription.unsubscribe()
          
          // Proceed with your post-auth logic
          // (quiz intent, onboarding check, navigation)
        }
        
        if (event === 'SIGNED_IN' && session) {
          // Also handle SIGNED_IN for other flows (email, etc.)
          console.log('✅ Sign-in successful:', session.user.email)
          subscription.unsubscribe()
          
          // Proceed with post-auth logic
        }
      }
    )
  }
  
  handleCallback()
  
  return () => {
    mounted = false
  }
}, [navigate])
```

**What Changed:**
- ❌ Removed: Manual hash parsing, setSession(), token extraction
- ✅ Added: Listen for `INITIAL_SESSION` event after auto code exchange
- ✅ Simpler: ~50 lines vs 150+ lines
- ✅ Standard: Uses Supabase's built-in PKCE handling

### Phase 4: Verify OAuth Flow Type

Add temporary logging to verify PKCE is working:

```javascript
// In AuthCallback.jsx
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search)
  const hashParams = new URLSearchParams(window.location.hash.substring(1))
  
  console.log('OAuth Callback Type:')
  if (urlParams.has('code')) {
    console.log('✅ PKCE Flow (code in query params)')
  } else if (hashParams.has('access_token')) {
    console.log('❌ Implicit Flow (tokens in hash) - NEED TO FIX')
  }
}, [])
```

---

## Migration Checklist

- [ ] Enable PKCE in Supabase dashboard
- [ ] Add exact redirect URLs (remove wildcard)
- [ ] Test Google OAuth - verify `?code=...` in callback URL (not `#access_token=...`)
- [ ] Simplify AuthCallback to use auto-detection
- [ ] Remove manual token parsing code
- [ ] Test sign-in flow end-to-end
- [ ] Verify session persistence works
- [ ] Test quiz-to-signup flow
- [ ] Remove debug logging

---

## Testing After Migration

### Expected Callback URL Format
**Before (Implicit Flow):**
```
https://your-app.replit.dev/auth/callback#access_token=eyJ...&refresh_token=...
```

**After (PKCE Flow):**
```
https://your-app.replit.dev/auth/callback?code=abc123def456
```

### Console Output
After PKCE migration, you should see:
```
[AuthCallback] OAuth Callback Type:
✅ PKCE Flow (code in query params)
[AuthCallback] Session detected: user@example.com
[AuthCallback] Redirecting to dashboard
```

---

## Rollback Plan

If PKCE causes issues:
1. In Supabase dashboard, re-enable implicit flow temporarily
2. Keep the manual token parsing code in AuthCallback
3. Debug PKCE setup before trying again

**Note:** Google OAuth specifically recommends PKCE for all client-side apps, so this migration is important for both security and future compatibility.
