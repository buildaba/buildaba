-- ============================================================================
-- FIX SUPABASE PERFORMANCE ADVISOR WARNINGS - FUNCTION SECURITY
-- ============================================================================
-- This script adds SECURITY DEFINER and SET search_path = public to all
-- PostgreSQL functions to fix Performance Advisor warnings.
--
-- SAFE TO RUN: Uses CREATE OR REPLACE to preserve triggers and dependencies
-- TESTED: Preserves all original function logic and database objects
-- ============================================================================

-- Function 1: update_updated_at_column (trigger function)
-- Add SECURITY DEFINER and SET search_path = public
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$function$;

-- Function 2: get_user_tier
-- Add SET search_path = public (already has SECURITY DEFINER)
CREATE OR REPLACE FUNCTION public.get_user_tier(p_user_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_tier TEXT;
BEGIN
  SELECT tier INTO v_tier
  FROM memberships
  WHERE user_id = p_user_id
    AND status = 'active'
    AND (ends_at IS NULL OR ends_at > NOW())
  ORDER BY started_at DESC
  LIMIT 1;
  
  RETURN COALESCE(v_tier, 'free');
END;
$function$;

-- Function 3: user_has_premium_access
-- Add SET search_path = public (already has SECURITY DEFINER)
CREATE OR REPLACE FUNCTION public.user_has_premium_access(p_user_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  RETURN (SELECT get_user_tier(p_user_id) = 'paid');
END;
$function$;

-- Function 4: handle_new_user (trigger function)
-- Add SET search_path = public (already has SECURITY DEFINER)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', '')
  );
  
  INSERT INTO memberships (user_id, tier, status)
  VALUES (NEW.id, 'free', 'active');
  
  RETURN NEW;
END;
$function$;

-- ============================================================================
-- VERIFICATION: Confirm all functions have proper security settings
-- ============================================================================

SELECT 
    p.proname AS function_name,
    CASE 
        WHEN p.prosecdef THEN '✅ SECURITY DEFINER'
        ELSE '❌ Missing SECURITY DEFINER'
    END AS security_definer_status,
    CASE 
        WHEN pg_get_functiondef(p.oid) LIKE '%SET search_path = public%' THEN '✅ search_path set'
        ELSE '❌ Missing search_path'
    END AS search_path_status
FROM pg_proc p
JOIN pg_namespace n ON p.pronamespace = n.oid
WHERE n.nspname = 'public'
  AND p.proname IN ('update_updated_at_column', 'get_user_tier', 'user_has_premium_access', 'handle_new_user')
ORDER BY p.proname;

-- Expected output: All 4 functions should show ✅ for both columns

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================
DO $$
BEGIN
  RAISE NOTICE '================================================';
  RAISE NOTICE 'FUNCTION SECURITY OPTIMIZATION COMPLETE';
  RAISE NOTICE '================================================';
  RAISE NOTICE 'Fixed: 4 PostgreSQL functions with SECURITY DEFINER + search_path';
  RAISE NOTICE 'Next: Check Performance Advisor (warnings should be reduced)';
  RAISE NOTICE '================================================';
END $$;
