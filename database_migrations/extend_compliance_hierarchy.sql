-- Migration: Extend compliance_content for hierarchical system
-- Adds system and section fields to support Compliance Operating System and Audit Defense Toolkit
-- Run this in your Supabase SQL Editor

-- Add new columns to support hierarchy
ALTER TABLE compliance_content 
ADD COLUMN IF NOT EXISTS system VARCHAR(100) DEFAULT 'compliance_os',
ADD COLUMN IF NOT EXISTS section VARCHAR(100),
ADD COLUMN IF NOT EXISTS tier_requirement VARCHAR(20) DEFAULT 'free', -- 'free' or 'paid'
ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0;

-- Add comments for new fields
COMMENT ON COLUMN compliance_content.system IS 'Top-level system: compliance_os, audit_defense';
COMMENT ON COLUMN compliance_content.section IS 'Section within system: practice_launch, scope_ethics, client_agreements, etc.';
COMMENT ON COLUMN compliance_content.tier_requirement IS 'Tier required to access this content: free or paid';
COMMENT ON COLUMN compliance_content.display_order IS 'Order for displaying sections within a system';

-- Update existing Practice Launch Assistant data to be part of Compliance Operating System, Section 1
UPDATE compliance_content 
SET 
  system = 'compliance_os',
  section = 'practice_launch',
  tier_requirement = 'free',
  display_order = CASE category
    WHEN 'llc_formation' THEN 1
    WHEN 'banking' THEN 2
    WHEN 'insurance' THEN 3
    WHEN 'licensing' THEN 4
    WHEN 'telehealth' THEN 5
  END
WHERE system IS NULL OR system = 'compliance_os';

-- Update unique constraint to include system and section
ALTER TABLE compliance_content 
DROP CONSTRAINT IF EXISTS compliance_content_state_category_content_version_key;

CREATE UNIQUE INDEX IF NOT EXISTS idx_compliance_content_unique 
  ON compliance_content(state, system, section, category, content_version);

-- Add index for faster system/section queries
CREATE INDEX IF NOT EXISTS idx_compliance_content_system_section 
  ON compliance_content(system, section, display_order) 
  WHERE status = 'active';

-- Update RLS policies to enforce tier-based access control
-- Drop old policies if they exist
DROP POLICY IF EXISTS "Public can view active compliance content" ON compliance_content;
DROP POLICY IF EXISTS "Anyone can view free compliance content" ON compliance_content;
DROP POLICY IF EXISTS "Paid members can view paid compliance content" ON compliance_content;

-- Free tier content accessible to everyone
CREATE POLICY "Anyone can view free compliance content" 
  ON compliance_content 
  FOR SELECT 
  TO anon, authenticated
  USING (status = 'active' AND tier_requirement = 'free');

-- Paid tier content only accessible to paid members
CREATE POLICY "Paid members can view paid compliance content" 
  ON compliance_content 
  FOR SELECT 
  TO authenticated
  USING (
    status = 'active' 
    AND tier_requirement = 'paid' 
    AND EXISTS (
      SELECT 1 FROM memberships 
      WHERE memberships.user_id = auth.uid() 
      AND memberships.tier = 'paid'
      AND memberships.status = 'active'
    )
  );
