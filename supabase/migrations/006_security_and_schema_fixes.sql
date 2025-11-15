-- =====================================================
-- CRITICAL SECURITY & SCHEMA FIXES
-- Run this in Supabase SQL Editor: https://app.supabase.com/project/_/sql
-- 
-- This migration fixes:
-- 1. RLS policy bypass vulnerabilities (missing WITH CHECK clauses)
-- 2. Cross-user data manipulation in CEU entries
-- 3. Missing production tables (quiz_results, practice_setup_profile, etc.)
-- 4. Performance indexes
-- =====================================================

-- =====================================================
-- PART 1: FIX RLS SECURITY VULNERABILITIES
-- All policies using FOR ALL need WITH CHECK clauses
-- =====================================================

-- Fix profile_specializations policies
DROP POLICY IF EXISTS "Users can manage their own specializations" ON profile_specializations;
DROP POLICY IF EXISTS "Users can insert their own specializations" ON profile_specializations;
CREATE POLICY "Users can insert their own specializations"
  ON profile_specializations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own specializations" ON profile_specializations;
CREATE POLICY "Users can update their own specializations"
  ON profile_specializations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own specializations" ON profile_specializations;
CREATE POLICY "Users can delete their own specializations"
  ON profile_specializations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix profile_preferences policies
DROP POLICY IF EXISTS "Users can manage their own preferences" ON profile_preferences;
DROP POLICY IF EXISTS "Users can insert their own preferences" ON profile_preferences;
CREATE POLICY "Users can insert their own preferences"
  ON profile_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own preferences" ON profile_preferences;
CREATE POLICY "Users can update their own preferences"
  ON profile_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own preferences" ON profile_preferences;
CREATE POLICY "Users can delete their own preferences"
  ON profile_preferences FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix profile_constraints policies
DROP POLICY IF EXISTS "Users can manage their own constraints" ON profile_constraints;
DROP POLICY IF EXISTS "Users can insert their own constraints" ON profile_constraints;
CREATE POLICY "Users can insert their own constraints"
  ON profile_constraints FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own constraints" ON profile_constraints;
CREATE POLICY "Users can update their own constraints"
  ON profile_constraints FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own constraints" ON profile_constraints;
CREATE POLICY "Users can delete their own constraints"
  ON profile_constraints FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix certification_cycles policies
DROP POLICY IF EXISTS "Users can manage their own certification cycles" ON certification_cycles;
DROP POLICY IF EXISTS "Users can insert their own certification cycles" ON certification_cycles;
CREATE POLICY "Users can insert their own certification cycles"
  ON certification_cycles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own certification cycles" ON certification_cycles;
CREATE POLICY "Users can update their own certification cycles"
  ON certification_cycles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own certification cycles" ON certification_cycles;
CREATE POLICY "Users can delete their own certification cycles"
  ON certification_cycles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix ceu_entries policies
DROP POLICY IF EXISTS "Users can manage their own CEU entries" ON ceu_entries;
DROP POLICY IF EXISTS "Users can insert their own CEU entries" ON ceu_entries;
CREATE POLICY "Users can insert their own CEU entries"
  ON ceu_entries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own CEU entries" ON ceu_entries;
CREATE POLICY "Users can update their own CEU entries"
  ON ceu_entries FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own CEU entries" ON ceu_entries;
CREATE POLICY "Users can delete their own CEU entries"
  ON ceu_entries FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix ceu_certificates policies
DROP POLICY IF EXISTS "Users can manage their own certificates" ON ceu_certificates;
DROP POLICY IF EXISTS "Users can insert their own certificates" ON ceu_certificates;
CREATE POLICY "Users can insert their own certificates"
  ON ceu_certificates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own certificates" ON ceu_certificates;
CREATE POLICY "Users can update their own certificates"
  ON ceu_certificates FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own certificates" ON ceu_certificates;
CREATE POLICY "Users can delete their own certificates"
  ON ceu_certificates FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- =====================================================
-- PART 2: ADD DATA INTEGRITY CONSTRAINT
-- Prevent CEU entries from being attached to other users' cycles
-- =====================================================

-- Add constraint to ensure ceu_entries.cycle_id belongs to same user
CREATE OR REPLACE FUNCTION check_ceu_entry_ownership()
RETURNS TRIGGER AS $$
DECLARE
  v_cycle_user_id UUID;
BEGIN
  -- Get the user_id from the certification cycle
  SELECT user_id INTO v_cycle_user_id
  FROM certification_cycles
  WHERE id = NEW.cycle_id;
  
  -- Ensure the cycle belongs to the same user as the CEU entry
  IF v_cycle_user_id IS NULL THEN
    RAISE EXCEPTION 'Certification cycle does not exist';
  END IF;
  
  IF v_cycle_user_id != NEW.user_id THEN
    RAISE EXCEPTION 'Cannot attach CEU entry to another user''s certification cycle';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to enforce ownership check
DROP TRIGGER IF EXISTS enforce_ceu_entry_ownership ON ceu_entries;
CREATE TRIGGER enforce_ceu_entry_ownership
  BEFORE INSERT OR UPDATE ON ceu_entries
  FOR EACH ROW
  EXECUTE FUNCTION check_ceu_entry_ownership();

-- =====================================================
-- PART 3: CREATE MISSING PRODUCTION TABLES
-- These tables exist in production but are missing from migrations
-- =====================================================

-- Quiz Results Table (stores quiz completion data)
CREATE TABLE IF NOT EXISTS quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  archetype_id TEXT NOT NULL,
  practice_model_scores JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies for quiz_results
DROP POLICY IF EXISTS "Users can view their own quiz results" ON quiz_results;
CREATE POLICY "Users can view their own quiz results"
  ON quiz_results FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own quiz results" ON quiz_results;
CREATE POLICY "Users can insert their own quiz results"
  ON quiz_results FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anonymous users can insert quiz results" ON quiz_results;
CREATE POLICY "Anonymous users can insert quiz results"
  ON quiz_results FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

DROP POLICY IF EXISTS "Anonymous users can view unattached quiz results" ON quiz_results;
CREATE POLICY "Anonymous users can view unattached quiz results"
  ON quiz_results FOR SELECT
  TO anon
  USING (user_id IS NULL);

-- Indexes for quiz_results
CREATE INDEX IF NOT EXISTS idx_quiz_results_user_id ON quiz_results(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_results_created_at ON quiz_results(created_at DESC);

-- Practice Setup Profile Table
CREATE TABLE IF NOT EXISTS practice_setup_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  state VARCHAR,
  has_legal_entity BOOLEAN DEFAULT FALSE,
  entity_type VARCHAR,
  accepts_insurance BOOLEAN DEFAULT FALSE,
  offers_telehealth BOOLEAN DEFAULT FALSE,
  multistate_practice BOOLEAN DEFAULT FALSE,
  completed_steps TEXT[] DEFAULT '{}'::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE practice_setup_profile ENABLE ROW LEVEL SECURITY;

-- RLS Policies for practice_setup_profile
DROP POLICY IF EXISTS "Users can view their own practice setup" ON practice_setup_profile;
CREATE POLICY "Users can view their own practice setup"
  ON practice_setup_profile FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own practice setup" ON practice_setup_profile;
CREATE POLICY "Users can insert their own practice setup"
  ON practice_setup_profile FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own practice setup" ON practice_setup_profile;
CREATE POLICY "Users can update their own practice setup"
  ON practice_setup_profile FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own practice setup" ON practice_setup_profile;
CREATE POLICY "Users can delete their own practice setup"
  ON practice_setup_profile FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS update_practice_setup_profile_updated_at ON practice_setup_profile;
CREATE TRIGGER update_practice_setup_profile_updated_at
  BEFORE UPDATE ON practice_setup_profile
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Index for practice_setup_profile
CREATE INDEX IF NOT EXISTS idx_practice_setup_profile_user_id ON practice_setup_profile(user_id);

-- Affiliate Tracking Table
CREATE TABLE IF NOT EXISTS affiliate_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  affiliate_type VARCHAR NOT NULL,
  provider VARCHAR NOT NULL,
  clicked_at TIMESTAMPTZ DEFAULT NOW(),
  converted BOOLEAN DEFAULT FALSE,
  conversion_date TIMESTAMPTZ,
  commission_value NUMERIC,
  notes TEXT
);

-- Enable RLS
ALTER TABLE affiliate_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policies for affiliate_tracking (users can view their own, admins manage all)
DROP POLICY IF EXISTS "Users can view their own affiliate tracking" ON affiliate_tracking;
CREATE POLICY "Users can view their own affiliate tracking"
  ON affiliate_tracking FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Service role can manage all affiliate tracking" ON affiliate_tracking;
CREATE POLICY "Service role can manage all affiliate tracking"
  ON affiliate_tracking FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Indexes for affiliate_tracking
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_user_id ON affiliate_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_provider ON affiliate_tracking(provider);
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_converted ON affiliate_tracking(converted, clicked_at DESC);

-- Compliance Content Table
CREATE TABLE IF NOT EXISTS compliance_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state VARCHAR NOT NULL,
  category VARCHAR NOT NULL,
  title TEXT NOT NULL,
  content_json JSONB NOT NULL,
  affiliate_links JSONB,
  content_version INTEGER DEFAULT 1,
  status VARCHAR DEFAULT 'active',
  last_verified_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  system VARCHAR DEFAULT 'compliance_operating_system',
  section VARCHAR,
  tier_requirement VARCHAR DEFAULT 'free',
  display_order INTEGER DEFAULT 0
);

-- Enable RLS for compliance_content (public read, admin write)
ALTER TABLE compliance_content ENABLE ROW LEVEL SECURITY;

-- RLS Policies for compliance_content
-- NOTE: This table contains public educational content (state regulations, compliance guides)
-- All active content is intentionally publicly readable (similar to documentation/blog)
-- Only service role (admins) can write/modify content
DROP POLICY IF EXISTS "Anyone can view active compliance content" ON compliance_content;
CREATE POLICY "Anyone can view active compliance content"
  ON compliance_content FOR SELECT
  USING (status = 'active');

DROP POLICY IF EXISTS "Service role can manage compliance content" ON compliance_content;
CREATE POLICY "Service role can manage compliance content"
  ON compliance_content FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS update_compliance_content_updated_at ON compliance_content;
CREATE TRIGGER update_compliance_content_updated_at
  BEFORE UPDATE ON compliance_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Indexes for compliance_content (important for performance)
CREATE INDEX IF NOT EXISTS idx_compliance_content_state ON compliance_content(state);
CREATE INDEX IF NOT EXISTS idx_compliance_content_category ON compliance_content(category);
CREATE INDEX IF NOT EXISTS idx_compliance_content_tier ON compliance_content(tier_requirement);
CREATE INDEX IF NOT EXISTS idx_compliance_content_system_section ON compliance_content(system, section);
CREATE INDEX IF NOT EXISTS idx_compliance_content_status ON compliance_content(status, display_order);

-- =====================================================
-- PART 4: ADD MISSING INDEXES FOR PERFORMANCE
-- =====================================================

-- Add state column to quiz_responses if it doesn't exist (mentioned in schema but may be missing)
ALTER TABLE quiz_responses ADD COLUMN IF NOT EXISTS state VARCHAR;

-- =====================================================
-- VERIFICATION QUERIES
-- Run these after migration to verify security fixes
-- =====================================================

-- Uncomment these to verify policies are working correctly:
/*
-- This should show all tables have proper WITH CHECK clauses
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND cmd IN ('INSERT', 'UPDATE', 'ALL')
ORDER BY tablename, policyname;

-- Verify all user-owned tables have RLS enabled
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;
*/
