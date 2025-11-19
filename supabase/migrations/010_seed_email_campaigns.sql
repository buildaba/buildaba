-- Migration 010: Seed Email Campaigns
-- Initial campaign and sequence data for Build ABA email automation

-- =====================================================
-- INSERT CAMPAIGNS
-- =====================================================

INSERT INTO public.email_campaigns (name, description, trigger_type, status)
VALUES
  ('7-Day Onboarding', 'Post-signup onboarding sequence to activate new users and drive conversion', 'signup', 'active'),
  ('Premium Feature Click', 'Conversion sequence triggered when free users click locked premium features', 'premium_click', 'active'),
  ('Re-engagement', '7+ day inactive user re-engagement campaign', 'inactivity', 'paused')
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- INSERT 7-DAY ONBOARDING SEQUENCES
-- =====================================================

-- Get the campaign ID for onboarding
DO $$
DECLARE
  v_onboarding_campaign_id UUID;
  v_premium_campaign_id UUID;
BEGIN
  SELECT id INTO v_onboarding_campaign_id FROM public.email_campaigns WHERE name = '7-Day Onboarding';
  SELECT id INTO v_premium_campaign_id FROM public.email_campaigns WHERE name = 'Premium Feature Click';
  
  -- Day 0: Welcome Email (Immediate)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    1,
    0,
    'Your {{practice_model}} blueprint is ready 🎯',
    'ONBOARDING_DAY_0',
    '["first_name", "practice_model", "state"]'::jsonb,
    'active'
  );
  
  -- Day 1: Common Mistake Email (24 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    2,
    24,
    'Most BCBAs skip this step (don''t make that mistake)',
    'ONBOARDING_DAY_1',
    '["first_name", "state"]'::jsonb,
    'active'
  );
  
  -- Day 2: 3 Systems Email (48 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    3,
    48,
    'Set these up NOW (before client #1)',
    'ONBOARDING_DAY_2',
    '["first_name"]'::jsonb,
    'active'
  );
  
  -- Day 3: Revenue Model Email (72 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    4,
    72,
    'The {{practice_model}} revenue playbook',
    'ONBOARDING_DAY_3',
    '["first_name", "practice_model"]'::jsonb,
    'active'
  );
  
  -- Day 4: Founder Story Email (96 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    5,
    96,
    'Can I ask you something?',
    'ONBOARDING_DAY_4',
    '["first_name"]'::jsonb,
    'active'
  );
  
  -- Day 5: AI Assistant Preview (120 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    6,
    120,
    'Ask me anything about your {{state}} practice 🤖',
    'ONBOARDING_DAY_5',
    '["first_name", "state"]'::jsonb,
    'active'
  );
  
  -- Day 7: Conversion Ask (168 hours)
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_onboarding_campaign_id,
    7,
    168,
    'The shortcut (if you want it)',
    'ONBOARDING_DAY_7',
    '["first_name"]'::jsonb,
    'active'
  );
  
  -- =====================================================
  -- INSERT PREMIUM CONVERSION SEQUENCES
  -- =====================================================
  
  -- Immediate: Unlock Feature
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_premium_campaign_id,
    1,
    0,
    'Unlock {{feature_name}} now',
    'PREMIUM_CLICK_IMMEDIATE',
    '["first_name", "feature_name"]'::jsonb,
    'active'
  );
  
  -- Day 3: Social Proof
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_premium_campaign_id,
    2,
    72,
    'How {{state}} BCBAs use {{feature_name}}',
    'PREMIUM_CLICK_DAY_3',
    '["first_name", "state", "feature_name"]'::jsonb,
    'active'
  );
  
  -- Day 7: Final Urgency
  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES (
    v_premium_campaign_id,
    3,
    168,
    'Last chance: Founding member pricing ends tonight',
    'PREMIUM_CLICK_DAY_7',
    '["first_name"]'::jsonb,
    'active'
  );
  
  RAISE NOTICE '✓ Email campaigns and sequences seeded successfully';
  RAISE NOTICE '  - 7-Day Onboarding: 7 emails';
  RAISE NOTICE '  - Premium Feature Click: 3 emails';
END $$;
