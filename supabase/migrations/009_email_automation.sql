-- Migration 009: Email Automation System
-- Complete database schema for AgentMail-powered email automation
-- Supports campaigns, sequences, enrollments, queue, and analytics

-- =====================================================
-- EMAIL CAMPAIGNS
-- Campaign definitions (e.g., "7-Day Onboarding", "Premium Conversion")
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  trigger_type TEXT NOT NULL CHECK (trigger_type IN ('signup', 'premium_click', 'inactivity', 'manual')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- EMAIL SEQUENCES
-- Individual emails within a campaign
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_sequences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES public.email_campaigns(id) ON DELETE CASCADE,
  sequence_order INTEGER NOT NULL,
  delay_hours INTEGER NOT NULL DEFAULT 0,
  subject_template TEXT NOT NULL,
  body_template TEXT NOT NULL,
  personalization_fields JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(campaign_id, sequence_order)
);

-- =====================================================
-- EMAIL ENROLLMENTS
-- Tracks which users are enrolled in which campaigns
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id UUID NOT NULL REFERENCES public.email_campaigns(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused', 'unsubscribed')),
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  last_sent_sequence_id UUID REFERENCES public.email_sequences(id),
  metadata JSONB DEFAULT '{}'::jsonb,
  UNIQUE(user_id, campaign_id)
);

-- =====================================================
-- EMAIL QUEUE
-- Scheduled emails waiting to be sent
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id UUID NOT NULL REFERENCES public.email_enrollments(id) ON DELETE CASCADE,
  sequence_id UUID NOT NULL REFERENCES public.email_sequences(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scheduled_for TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sending', 'sent', 'failed', 'cancelled')),
  retry_count INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  sent_at TIMESTAMPTZ
);

CREATE INDEX idx_email_queue_scheduled ON public.email_queue(scheduled_for, status) WHERE status = 'pending';
CREATE INDEX idx_email_queue_user ON public.email_queue(user_id);

-- =====================================================
-- EMAIL LOGS
-- Complete history of sent emails with engagement tracking
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  queue_id UUID REFERENCES public.email_queue(id) ON DELETE SET NULL,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id UUID NOT NULL REFERENCES public.email_campaigns(id) ON DELETE CASCADE,
  sequence_id UUID NOT NULL REFERENCES public.email_sequences(id) ON DELETE CASCADE,
  
  email_address TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  opened_at TIMESTAMPTZ,
  clicked_at TIMESTAMPTZ,
  converted_at TIMESTAMPTZ,
  unsubscribed_at TIMESTAMPTZ,
  
  agentmail_message_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX idx_email_logs_user ON public.email_logs(user_id);
CREATE INDEX idx_email_logs_campaign ON public.email_logs(campaign_id);
CREATE INDEX idx_email_logs_sent ON public.email_logs(sent_at DESC);

-- =====================================================
-- EMAIL PREFERENCES
-- User email preferences and unsubscribe management
-- =====================================================
CREATE TABLE IF NOT EXISTS public.email_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  
  unsubscribed_all BOOLEAN DEFAULT FALSE,
  unsubscribed_marketing BOOLEAN DEFAULT FALSE,
  unsubscribed_product BOOLEAN DEFAULT FALSE,
  unsubscribed_transactional BOOLEAN DEFAULT FALSE,
  
  unsubscribe_token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

ALTER TABLE public.email_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_preferences ENABLE ROW LEVEL SECURITY;

-- Campaigns: Admin only (managed via backend/Edge Functions)
CREATE POLICY "Admin can manage campaigns" 
  ON public.email_campaigns FOR ALL 
  USING (auth.role() = 'service_role');

-- Sequences: Admin only
CREATE POLICY "Admin can manage sequences" 
  ON public.email_sequences FOR ALL 
  USING (auth.role() = 'service_role');

-- Enrollments: Users can view their own
CREATE POLICY "Users can view own enrollments" 
  ON public.email_enrollments FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage enrollments" 
  ON public.email_enrollments FOR ALL 
  USING (auth.role() = 'service_role');

-- Queue: Service role only
CREATE POLICY "Service role can manage queue" 
  ON public.email_queue FOR ALL 
  USING (auth.role() = 'service_role');

-- Logs: Users can view their own
CREATE POLICY "Users can view own email logs" 
  ON public.email_logs FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage logs" 
  ON public.email_logs FOR ALL 
  USING (auth.role() = 'service_role');

-- Preferences: Users can manage their own
CREATE POLICY "Users can view own preferences" 
  ON public.email_preferences FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences" 
  ON public.email_preferences FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage preferences" 
  ON public.email_preferences FOR ALL 
  USING (auth.role() = 'service_role');

-- =====================================================
-- TRIGGERS
-- Auto-update timestamps
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_email_campaigns_updated_at
  BEFORE UPDATE ON public.email_campaigns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_email_sequences_updated_at
  BEFORE UPDATE ON public.email_sequences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_email_preferences_updated_at
  BEFORE UPDATE ON public.email_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Function to enroll a user in a campaign
CREATE OR REPLACE FUNCTION enroll_user_in_campaign(
  p_user_id UUID,
  p_campaign_id UUID,
  p_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS UUID AS $$
DECLARE
  v_enrollment_id UUID;
  v_sequence RECORD;
  v_queue_id UUID;
BEGIN
  -- Create enrollment
  INSERT INTO public.email_enrollments (user_id, campaign_id, metadata, status)
  VALUES (p_user_id, p_campaign_id, p_metadata, 'active')
  ON CONFLICT (user_id, campaign_id) DO UPDATE
  SET status = 'active', enrolled_at = NOW()
  RETURNING id INTO v_enrollment_id;
  
  -- Queue all emails in the sequence
  FOR v_sequence IN 
    SELECT id, delay_hours 
    FROM public.email_sequences 
    WHERE campaign_id = p_campaign_id AND status = 'active'
    ORDER BY sequence_order
  LOOP
    INSERT INTO public.email_queue (
      enrollment_id,
      sequence_id,
      user_id,
      scheduled_for,
      status
    ) VALUES (
      v_enrollment_id,
      v_sequence.id,
      p_user_id,
      NOW() + (v_sequence.delay_hours || ' hours')::INTERVAL,
      'pending'
    );
  END LOOP;
  
  RETURN v_enrollment_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- VERIFICATION
-- =====================================================

DO $$
BEGIN
  RAISE NOTICE '✓ Email automation tables created successfully';
  RAISE NOTICE '  - email_campaigns';
  RAISE NOTICE '  - email_sequences';
  RAISE NOTICE '  - email_enrollments';
  RAISE NOTICE '  - email_queue';
  RAISE NOTICE '  - email_logs';
  RAISE NOTICE '  - email_preferences';
  RAISE NOTICE '✓ RLS policies configured';
  RAISE NOTICE '✓ Helper function enroll_user_in_campaign() created';
END $$;
