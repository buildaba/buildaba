-- Migration 011: Email RPC Functions
-- Server-side functions for secure email enrollment (callable from frontend)

-- =====================================================
-- ENROLL USER IN CAMPAIGN (RPC)
-- =====================================================
CREATE OR REPLACE FUNCTION public.enroll_user_in_campaign(
  p_campaign_id UUID,
  p_metadata JSONB DEFAULT '{}'::jsonb
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
  v_enrollment_id UUID;
  v_sequence RECORD;
  v_scheduled_time TIMESTAMPTZ;
BEGIN
  -- Get current user ID from auth context
  v_user_id := auth.uid();
  
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;
  
  -- Check if already enrolled
  SELECT id INTO v_enrollment_id
  FROM public.email_enrollments
  WHERE user_id = v_user_id 
    AND campaign_id = p_campaign_id
    AND status = 'active';
  
  -- Create or reactivate enrollment
  IF v_enrollment_id IS NULL THEN
    INSERT INTO public.email_enrollments (user_id, campaign_id, status, enrolled_at, metadata)
    VALUES (v_user_id, p_campaign_id, 'active', NOW(), p_metadata)
    ON CONFLICT (user_id, campaign_id) 
    DO UPDATE SET 
      status = 'active',
      enrolled_at = NOW(),
      metadata = p_metadata
    RETURNING id INTO v_enrollment_id;
  END IF;
  
  -- Create email_preferences if not exists
  INSERT INTO public.email_preferences (user_id)
  VALUES (v_user_id)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Queue all sequences for this campaign
  FOR v_sequence IN 
    SELECT * FROM public.email_sequences
    WHERE campaign_id = p_campaign_id
      AND status = 'active'
    ORDER BY sequence_order
  LOOP
    v_scheduled_time := NOW() + (v_sequence.delay_hours || ' hours')::INTERVAL;
    
    INSERT INTO public.email_queue (
      enrollment_id,
      sequence_id,
      user_id,
      scheduled_for,
      status
    ) VALUES (
      v_enrollment_id,
      v_sequence.id,
      v_user_id,
      v_scheduled_time,
      'pending'
    )
    ON CONFLICT DO NOTHING;
  END LOOP;
  
  RETURN v_enrollment_id;
END;
$$;

-- =====================================================
-- ENROLL IN ONBOARDING (CONVENIENCE FUNCTION)
-- =====================================================
CREATE OR REPLACE FUNCTION public.enroll_in_onboarding()
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_campaign_id UUID;
BEGIN
  -- Get the onboarding campaign ID
  SELECT id INTO v_campaign_id
  FROM public.email_campaigns
  WHERE name = '7-Day Onboarding'
  LIMIT 1;
  
  IF v_campaign_id IS NULL THEN
    RAISE EXCEPTION 'Onboarding campaign not found';
  END IF;
  
  RETURN public.enroll_user_in_campaign(v_campaign_id);
END;
$$;

-- =====================================================
-- ENROLL IN PREMIUM CONVERSION (CONVENIENCE FUNCTION)
-- =====================================================
CREATE OR REPLACE FUNCTION public.enroll_in_premium_conversion(
  p_feature_name TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_campaign_id UUID;
  v_metadata JSONB;
BEGIN
  -- Get the premium conversion campaign ID
  SELECT id INTO v_campaign_id
  FROM public.email_campaigns
  WHERE name = 'Premium Feature Click'
  LIMIT 1;
  
  IF v_campaign_id IS NULL THEN
    RAISE EXCEPTION 'Premium conversion campaign not found';
  END IF;
  
  -- Build metadata
  v_metadata := jsonb_build_object(
    'feature_clicked', p_feature_name,
    'clicked_at', NOW()
  );
  
  RETURN public.enroll_user_in_campaign(v_campaign_id, v_metadata);
END;
$$;

-- =====================================================
-- UNSUBSCRIBE FROM EMAILS
-- =====================================================
CREATE OR REPLACE FUNCTION public.unsubscribe_from_emails(
  p_unsubscribe_token TEXT
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
BEGIN
  -- Find user by unsubscribe token
  SELECT user_id INTO v_user_id
  FROM public.email_preferences
  WHERE unsubscribe_token = p_unsubscribe_token;
  
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Invalid unsubscribe token';
  END IF;
  
  -- Mark as unsubscribed
  UPDATE public.email_preferences
  SET unsubscribed_all = TRUE,
      updated_at = NOW()
  WHERE user_id = v_user_id;
  
  -- Pause all active enrollments
  UPDATE public.email_enrollments
  SET status = 'unsubscribed'
  WHERE user_id = v_user_id
    AND status = 'active';
  
  -- Cancel all pending emails
  UPDATE public.email_queue
  SET status = 'cancelled'
  WHERE user_id = v_user_id
    AND status = 'pending';
  
  RETURN TRUE;
END;
$$;

-- =====================================================
-- GRANT EXECUTE PERMISSIONS
-- =====================================================
GRANT EXECUTE ON FUNCTION public.enroll_user_in_campaign TO authenticated;
GRANT EXECUTE ON FUNCTION public.enroll_in_onboarding TO authenticated;
GRANT EXECUTE ON FUNCTION public.enroll_in_premium_conversion TO authenticated;
GRANT EXECUTE ON FUNCTION public.unsubscribe_from_emails TO anon, authenticated;

-- =====================================================
-- COMMENTS
-- =====================================================
COMMENT ON FUNCTION public.enroll_user_in_campaign IS 'Securely enroll the current user in an email campaign (server-side only)';
COMMENT ON FUNCTION public.enroll_in_onboarding IS 'Enroll current user in 7-Day Onboarding sequence';
COMMENT ON FUNCTION public.enroll_in_premium_conversion IS 'Enroll current user in Premium Feature Click conversion sequence';
COMMENT ON FUNCTION public.unsubscribe_from_emails IS 'Unsubscribe user from all emails using their unsubscribe token';
