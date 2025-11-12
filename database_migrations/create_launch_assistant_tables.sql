-- Migration: Create Launch Assistant tables
-- Run this in your Supabase SQL Editor

-- ============================================
-- Table: compliance_content
-- Stores state-specific compliance guides and steps
-- ============================================
CREATE TABLE IF NOT EXISTS compliance_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  state VARCHAR(2) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'llc_formation', 'banking', 'insurance', 'licensing', 'telehealth'
  title TEXT NOT NULL,
  content_json JSONB NOT NULL, -- Structured content with steps, requirements, links
  affiliate_links JSONB, -- Partner URLs with tracking codes
  content_version INTEGER DEFAULT 1,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'archived', 'draft'
  last_verified_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(state, category, content_version)
);

-- Add indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_compliance_content_state_category_active 
  ON compliance_content(state, category) 
  WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_compliance_content_last_verified 
  ON compliance_content(state, category, last_verified_date DESC) 
  WHERE status = 'active';

-- Add comments
COMMENT ON TABLE compliance_content IS 'State-specific compliance guides and business setup information';
COMMENT ON COLUMN compliance_content.content_json IS 'Structured JSON containing steps, requirements, costs, timelines, etc.';
COMMENT ON COLUMN compliance_content.affiliate_links IS 'JSON object with affiliate partner URLs and tracking codes';
COMMENT ON COLUMN compliance_content.content_version IS 'Version number for tracking content updates and maintaining history';

-- Enable RLS for public read access
ALTER TABLE compliance_content ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Public read access for active content (both anonymous and authenticated)
CREATE POLICY "Public can view active compliance content" 
  ON compliance_content 
  FOR SELECT 
  TO anon, authenticated
  USING (status = 'active');

-- ============================================
-- Table: practice_setup_profile
-- Stores user's practice setup status and preferences
-- ============================================
CREATE TABLE IF NOT EXISTS practice_setup_profile (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  state VARCHAR(2),
  has_legal_entity BOOLEAN DEFAULT FALSE,
  entity_type VARCHAR(50), -- 'LLC', 'S-Corp', 'sole_proprietor', 'partnership'
  accepts_insurance BOOLEAN DEFAULT FALSE,
  offers_telehealth BOOLEAN DEFAULT FALSE,
  multistate_practice BOOLEAN DEFAULT FALSE,
  completed_steps TEXT[] DEFAULT '{}', -- Array of completed step IDs
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_practice_setup_profile_user_id ON practice_setup_profile(user_id);
CREATE INDEX IF NOT EXISTS idx_practice_setup_profile_state ON practice_setup_profile(state);

-- Add comments
COMMENT ON TABLE practice_setup_profile IS 'User practice setup status and business structure preferences';
COMMENT ON COLUMN practice_setup_profile.completed_steps IS 'Array of completed action step IDs for progress tracking';

-- Enable Row Level Security (RLS)
ALTER TABLE practice_setup_profile ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only see and update their own profile
CREATE POLICY "Users can view own practice setup profile" 
  ON practice_setup_profile 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own practice setup profile" 
  ON practice_setup_profile 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own practice setup profile" 
  ON practice_setup_profile 
  FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- Table: affiliate_tracking
-- Tracks affiliate link clicks and conversions
-- ============================================
CREATE TABLE IF NOT EXISTS affiliate_tracking (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  affiliate_type VARCHAR(50) NOT NULL, -- 'llc_formation', 'banking', 'insurance'
  provider VARCHAR(100) NOT NULL, -- 'ZenBusiness', 'Novo', 'Hiscox', etc.
  clicked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  converted BOOLEAN DEFAULT FALSE,
  conversion_date TIMESTAMP WITH TIME ZONE,
  commission_value DECIMAL(10, 2),
  notes TEXT
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_user_id ON affiliate_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_type ON affiliate_tracking(affiliate_type);
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_provider ON affiliate_tracking(provider);
CREATE INDEX IF NOT EXISTS idx_affiliate_tracking_clicked_at ON affiliate_tracking(clicked_at DESC);

-- Add comments
COMMENT ON TABLE affiliate_tracking IS 'Tracks affiliate link clicks and conversions for commission attribution';

-- Enable RLS
ALTER TABLE affiliate_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view their own tracking data
CREATE POLICY "Users can view own affiliate tracking" 
  ON affiliate_tracking 
  FOR SELECT 
  USING (auth.uid() = user_id);

-- RLS Policy: Allow inserting tracking records for authenticated users or anonymous clicks
CREATE POLICY "Users can insert affiliate tracking" 
  ON affiliate_tracking 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- RLS Policy: Users can update conversion status on their own records or anonymous clicks
CREATE POLICY "Users can update affiliate tracking conversions" 
  ON affiliate_tracking 
  FOR UPDATE 
  USING (auth.uid() = user_id OR user_id IS NULL)
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- ============================================
-- Trigger: Update updated_at timestamp
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_compliance_content_updated_at 
  BEFORE UPDATE ON compliance_content 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_practice_setup_profile_updated_at 
  BEFORE UPDATE ON practice_setup_profile 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Trigger: Auto-sync state from quiz_responses to practice_setup_profile
-- ============================================
CREATE OR REPLACE FUNCTION sync_state_to_practice_setup()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert or update practice_setup_profile when quiz_responses.state changes
  INSERT INTO practice_setup_profile (user_id, state)
  VALUES (NEW.user_id, NEW.state)
  ON CONFLICT (user_id) 
  DO UPDATE SET 
    state = EXCLUDED.state,
    updated_at = NOW()
  WHERE practice_setup_profile.state IS NULL; -- Only update if state hasn't been manually set
  
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER sync_quiz_state_to_setup 
  AFTER INSERT OR UPDATE OF state ON quiz_responses
  FOR EACH ROW 
  WHEN (NEW.state IS NOT NULL)
  EXECUTE FUNCTION sync_state_to_practice_setup();
