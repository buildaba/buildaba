-- =====================================================
-- FIX 9 FUNCTION SEARCH PATH WARNINGS
-- Build ABA Platform - Remaining Performance Warnings
-- =====================================================
-- These functions need SECURITY DEFINER and search_path
-- to prevent schema manipulation attacks
-- =====================================================

BEGIN;

-- =====================================================
-- FUNCTION 1: user_has_premium_access
-- =====================================================
CREATE OR REPLACE FUNCTION public.user_has_premium_access(user_id_param uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_tier text;
BEGIN
  SELECT tier INTO user_tier
  FROM memberships
  WHERE user_id = user_id_param;
  
  RETURN user_tier = 'premium';
END;
$$;

-- =====================================================
-- FUNCTION 2: sync_state_to_practice_setup
-- =====================================================
CREATE OR REPLACE FUNCTION public.sync_state_to_practice_setup()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update practice_setup_profile with state from quiz_responses
  INSERT INTO practice_setup_profile (user_id, state, updated_at)
  VALUES (NEW.user_id, NEW.state, NOW())
  ON CONFLICT (user_id)
  DO UPDATE SET state = NEW.state, updated_at = NOW();
  
  RETURN NEW;
END;
$$;

-- =====================================================
-- FUNCTION 3: get_user_tier
-- =====================================================
CREATE OR REPLACE FUNCTION public.get_user_tier(user_id_param uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_tier text;
BEGIN
  SELECT tier INTO user_tier
  FROM memberships
  WHERE user_id = user_id_param;
  
  RETURN COALESCE(user_tier, 'free');
END;
$$;

-- =====================================================
-- FUNCTION 4: update_updated_at_column
-- =====================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- =====================================================
-- FUNCTION 5: enroll_premium_user_in_onboarding_direct
-- =====================================================
CREATE OR REPLACE FUNCTION public.enroll_premium_user_in_onboarding_direct()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if user has premium tier
  IF NEW.tier = 'premium' THEN
    -- Enroll in onboarding campaign (if email campaigns table exists)
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'email_subscribers') THEN
      INSERT INTO email_subscribers (user_id, campaign_id, subscribed, created_at)
      SELECT NEW.user_id, ec.id, true, NOW()
      FROM email_campaigns ec
      WHERE ec.name = 'Premium Onboarding'
      ON CONFLICT (user_id, campaign_id) DO NOTHING;
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;

-- =====================================================
-- FUNCTION 6: get_ceu_progress
-- =====================================================
CREATE OR REPLACE FUNCTION public.get_ceu_progress(user_id_param uuid, cycle_id_param uuid)
RETURNS TABLE(
  total_hours numeric,
  ethics_hours numeric,
  supervision_hours numeric,
  remaining_hours numeric
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COALESCE(SUM(ce.hours), 0) as total_hours,
    COALESCE(SUM(ce.hours) FILTER (WHERE ce.category = 'ethics'), 0) as ethics_hours,
    COALESCE(SUM(ce.hours) FILTER (WHERE ce.category = 'supervision'), 0) as supervision_hours,
    GREATEST(0, 32 - COALESCE(SUM(ce.hours), 0)) as remaining_hours
  FROM ceu_entries ce
  WHERE ce.user_id = user_id_param
    AND ce.certification_cycle_id = cycle_id_param;
END;
$$;

-- =====================================================
-- FUNCTION 7: check_ceu_entry_ownership
-- =====================================================
CREATE OR REPLACE FUNCTION public.check_ceu_entry_ownership()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Verify that the certification_cycle_id belongs to the user
  IF NOT EXISTS (
    SELECT 1 FROM certification_cycles cc
    WHERE cc.id = NEW.certification_cycle_id
      AND cc.user_id = NEW.user_id
  ) THEN
    RAISE EXCEPTION 'Certification cycle does not belong to user';
  END IF;
  
  RETURN NEW;
END;
$$;

-- =====================================================
-- FUNCTION 8: check_cycle_completion
-- =====================================================
CREATE OR REPLACE FUNCTION public.check_cycle_completion()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  total_hours numeric;
  cycle_end_date date;
BEGIN
  -- Get total CEU hours for this cycle
  SELECT COALESCE(SUM(hours), 0) INTO total_hours
  FROM ceu_entries
  WHERE certification_cycle_id = NEW.certification_cycle_id;
  
  -- Get cycle end date
  SELECT end_date INTO cycle_end_date
  FROM certification_cycles
  WHERE id = NEW.certification_cycle_id;
  
  -- Mark cycle as completed if requirements met
  IF total_hours >= 32 THEN
    UPDATE certification_cycles
    SET status = 'completed'
    WHERE id = NEW.certification_cycle_id;
  END IF;
  
  RETURN NEW;
END;
$$;

-- =====================================================
-- FUNCTION 9: enroll_new_user_in_welcome_campaign_direct
-- =====================================================
CREATE OR REPLACE FUNCTION public.enroll_new_user_in_welcome_campaign_direct()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Enroll new user in welcome email campaign (if table exists)
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'email_subscribers') THEN
    INSERT INTO email_subscribers (user_id, campaign_id, subscribed, created_at)
    SELECT NEW.id, ec.id, true, NOW()
    FROM email_campaigns ec
    WHERE ec.name = 'Welcome Campaign'
    ON CONFLICT (user_id, campaign_id) DO NOTHING;
  END IF;
  
  RETURN NEW;
END;
$$;

COMMIT;

-- =====================================================
-- VERIFICATION
-- =====================================================
DO $$
DECLARE
  func_count integer;
BEGIN
  -- Count functions with proper security settings
  SELECT COUNT(*) INTO func_count
  FROM pg_proc p
  JOIN pg_namespace n ON p.pronamespace = n.oid
  WHERE n.nspname = 'public'
    AND p.proname IN (
      'user_has_premium_access',
      'sync_state_to_practice_setup',
      'get_user_tier',
      'update_updated_at_column',
      'enroll_premium_user_in_onboarding_direct',
      'get_ceu_progress',
      'check_ceu_entry_ownership',
      'check_cycle_completion',
      'enroll_new_user_in_welcome_campaign_direct'
    )
    AND p.prosecdef = true; -- SECURITY DEFINER is set
  
  IF func_count = 9 THEN
    RAISE NOTICE '✅ All 9 functions updated with SECURITY DEFINER';
  ELSE
    RAISE WARNING '⚠️  Only % of 9 functions have SECURITY DEFINER', func_count;
  END IF;
END $$;

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
DO $$
BEGIN
  RAISE NOTICE '================================================';
  RAISE NOTICE 'FUNCTION SECURITY OPTIMIZATION COMPLETE';
  RAISE NOTICE '================================================';
  RAISE NOTICE 'Fixed: 9 function search_path warnings';
  RAISE NOTICE 'Next: Check Performance Advisor (should show 1 warning remaining)';
  RAISE NOTICE 'Remaining: "Leaked Password Protection Disabled" - enable in Auth settings';
  RAISE NOTICE '================================================';
END $$;
