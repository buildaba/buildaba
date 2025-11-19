-- Database Triggers for Auto-Enrollment in Email Campaigns
-- Run this in your Supabase SQL Editor

-- =====================================================
-- TRIGGER 1: Auto-enroll new users in Welcome Campaign
-- =====================================================
CREATE OR REPLACE FUNCTION enroll_new_user_in_welcome_campaign()
RETURNS TRIGGER AS $$
DECLARE
  welcome_campaign_id UUID := '00000000-0000-0000-0000-000000000001';
  supabase_url TEXT := current_setting('app.settings.supabase_url', true);
  function_url TEXT;
BEGIN
  -- Construct the Edge Function URL
  function_url := supabase_url || '/functions/v1/enroll-user-in-campaign';
  
  -- Call the Edge Function asynchronously using pg_net
  PERFORM net.http_post(
    url := function_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
    ),
    body := jsonb_build_object(
      'userId', NEW.id::text,
      'campaignId', welcome_campaign_id::text
    )
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on profiles table (fires after new user signup)
DROP TRIGGER IF EXISTS trigger_enroll_welcome_campaign ON profiles;
CREATE TRIGGER trigger_enroll_welcome_campaign
  AFTER INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION enroll_new_user_in_welcome_campaign();

-- =====================================================
-- TRIGGER 2: Auto-enroll users in Premium Onboarding when upgrading
-- =====================================================
CREATE OR REPLACE FUNCTION enroll_premium_user_in_onboarding()
RETURNS TRIGGER AS $$
DECLARE
  premium_campaign_id UUID := '00000000-0000-0000-0000-000000000002';
  supabase_url TEXT := current_setting('app.settings.supabase_url', true);
  function_url TEXT;
BEGIN
  -- Only enroll if tier changed to 'paid' and status is 'active'
  IF NEW.tier = 'paid' AND NEW.status = 'active' THEN
    IF (TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND OLD.tier != 'paid')) THEN
      -- Construct the Edge Function URL
      function_url := supabase_url || '/functions/v1/enroll-user-in-campaign';
      
      -- Call the Edge Function asynchronously
      PERFORM net.http_post(
        url := function_url,
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
        ),
        body := jsonb_build_object(
          'userId', NEW.user_id::text,
          'campaignId', premium_campaign_id::text
        )
      );
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on memberships table
DROP TRIGGER IF EXISTS trigger_enroll_premium_onboarding ON memberships;
CREATE TRIGGER trigger_enroll_premium_onboarding
  AFTER INSERT OR UPDATE OF tier, status ON memberships
  FOR EACH ROW
  EXECUTE FUNCTION enroll_premium_user_in_onboarding();

-- =====================================================
-- SIMPLER ALTERNATIVE: Direct Database Enrollment (without pg_net)
-- Use this if pg_net is not available in your Supabase project
-- =====================================================

-- Alternative function that enrolls directly in database
CREATE OR REPLACE FUNCTION enroll_new_user_in_welcome_campaign_direct()
RETURNS TRIGGER AS $$
DECLARE
  welcome_campaign_id UUID := '00000000-0000-0000-0000-000000000001';
  enrollment_id UUID;
  sequence_record RECORD;
BEGIN
  -- Check if already enrolled
  IF EXISTS (
    SELECT 1 FROM email_enrollments 
    WHERE user_id = NEW.id AND campaign_id = welcome_campaign_id
  ) THEN
    RETURN NEW;
  END IF;

  -- Create enrollment
  INSERT INTO email_enrollments (user_id, campaign_id, status)
  VALUES (NEW.id, welcome_campaign_id, 'active')
  RETURNING id INTO enrollment_id;

  -- Schedule all sequence emails
  FOR sequence_record IN
    SELECT * FROM email_sequences
    WHERE campaign_id = welcome_campaign_id AND status = 'active'
    ORDER BY sequence_order
  LOOP
    INSERT INTO email_queue (
      enrollment_id,
      sequence_id,
      user_id,
      scheduled_for,
      status
    ) VALUES (
      enrollment_id,
      sequence_record.id,
      NEW.id,
      NOW() + (sequence_record.delay_hours || ' hours')::INTERVAL,
      'pending'
    );
  END LOOP;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Alternative trigger for direct enrollment
-- Uncomment these if you prefer direct database enrollment over Edge Function calls:
/*
DROP TRIGGER IF EXISTS trigger_enroll_welcome_campaign ON profiles;
CREATE TRIGGER trigger_enroll_welcome_campaign
  AFTER INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION enroll_new_user_in_welcome_campaign_direct();
*/

CREATE OR REPLACE FUNCTION enroll_premium_user_in_onboarding_direct()
RETURNS TRIGGER AS $$
DECLARE
  premium_campaign_id UUID := '00000000-0000-0000-0000-000000000002';
  enrollment_id UUID;
  sequence_record RECORD;
BEGIN
  -- Only enroll if tier changed to 'paid' and status is 'active'
  IF NEW.tier = 'paid' AND NEW.status = 'active' THEN
    IF (TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND OLD.tier != 'paid')) THEN
      
      -- Check if already enrolled
      IF EXISTS (
        SELECT 1 FROM email_enrollments 
        WHERE user_id = NEW.user_id AND campaign_id = premium_campaign_id
      ) THEN
        RETURN NEW;
      END IF;

      -- Create enrollment
      INSERT INTO email_enrollments (user_id, campaign_id, status)
      VALUES (NEW.user_id, premium_campaign_id, 'active')
      RETURNING id INTO enrollment_id;

      -- Schedule all sequence emails
      FOR sequence_record IN
        SELECT * FROM email_sequences
        WHERE campaign_id = premium_campaign_id AND status = 'active'
        ORDER BY sequence_order
      LOOP
        INSERT INTO email_queue (
          enrollment_id,
          sequence_id,
          user_id,
          scheduled_for,
          status
        ) VALUES (
          enrollment_id,
          sequence_record.id,
          NEW.user_id,
          NOW() + (sequence_record.delay_hours || ' hours')::INTERVAL,
          'pending'
        );
      END LOOP;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Alternative trigger for premium enrollment
-- Uncomment these if you prefer direct database enrollment:
/*
DROP TRIGGER IF EXISTS trigger_enroll_premium_onboarding ON memberships;
CREATE TRIGGER trigger_enroll_premium_onboarding
  AFTER INSERT OR UPDATE OF tier, status ON memberships
  FOR EACH ROW
  EXECUTE FUNCTION enroll_premium_user_in_onboarding_direct();
*/

-- =====================================================
-- Enable pg_net extension (if using Edge Function approach)
-- =====================================================
-- CREATE EXTENSION IF NOT EXISTS pg_net;

-- Note: You may need to set these in your Supabase dashboard:
-- ALTER DATABASE postgres SET "app.settings.supabase_url" TO 'https://your-project.supabase.co';
-- ALTER DATABASE postgres SET "app.settings.service_role_key" TO 'your-service-role-key';
