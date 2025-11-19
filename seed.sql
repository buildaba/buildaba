-- Seed email campaigns
INSERT INTO public.email_campaigns (name, description, trigger_type, status)
VALUES
  ('7-Day Onboarding', 'Post-signup onboarding sequence to activate new users and drive conversion', 'signup', 'active'),
  ('Premium Feature Click', 'Conversion sequence triggered when free users click locked premium features', 'premium_click', 'active'),
  ('Re-engagement', '7+ day inactive user re-engagement campaign', 'inactivity', 'paused')
ON CONFLICT (name) DO NOTHING;

-- Seed onboarding sequences
DO $$
DECLARE
  v_campaign_id UUID;
BEGIN
  SELECT id INTO v_campaign_id FROM public.email_campaigns WHERE name = '7-Day Onboarding';

  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES
    (v_campaign_id, 1, 0, 'Your {{practice_model}} blueprint is ready 🎯', 'ONBOARDING_DAY_0', '["first_name", "practice_model", "state"]'::jsonb, 'active'),
    (v_campaign_id, 2, 24, 'Most BCBAs skip this step (don''t make that mistake)', 'ONBOARDING_DAY_1', '["first_name", "state"]'::jsonb, 'active'),
    (v_campaign_id, 3, 48, 'Set these up NOW (before client #1)', 'ONBOARDING_DAY_2', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 4, 72, 'The {{practice_model}} revenue playbook', 'ONBOARDING_DAY_3', '["first_name", "practice_model"]'::jsonb, 'active'),
    (v_campaign_id, 5, 96, 'Real BCBA case study: $120K in 6 months', 'ONBOARDING_DAY_4', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 6, 120, 'You''re missing out on these premium tools', 'ONBOARDING_DAY_5', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 7, 144, 'Last call: Unlock your full practice toolkit', 'ONBOARDING_DAY_6', '["first_name"]'::jsonb, 'active')
  ON CONFLICT (campaign_id, sequence_order) DO NOTHING;
END $$;

-- Seed premium click sequences
DO $$
DECLARE
  v_campaign_id UUID;
BEGIN
  SELECT id INTO v_campaign_id FROM public.email_campaigns WHERE name = 'Premium Feature Click';

  INSERT INTO public.email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
  VALUES
    (v_campaign_id, 1, 0, 'Unlock {{feature_name}} + 50+ premium tools', 'PREMIUM_CLICK_0', '["first_name", "feature_name"]'::jsonb, 'active'),
    (v_campaign_id, 2, 48, 'See what Premium members get (vs. Free)', 'PREMIUM_CLICK_1', '["first_name"]'::jsonb, 'active'),
    (v_campaign_id, 3, 96, 'Limited time: Premium access for early adopters', 'PREMIUM_CLICK_2', '["first_name"]'::jsonb, 'active')
  ON CONFLICT (campaign_id, sequence_order) DO NOTHING;
END $$;

SELECT 'Seeding complete!' as status;
