-- Build ABA Database Schema
-- Run this in your Supabase SQL Editor: https://app.supabase.com/project/_/sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- PROFILES TABLE
-- Core BCBA user profile information
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  bcba_cert_number TEXT,
  employment_status TEXT CHECK (employment_status IN ('employed', 'independent', 'transitioning', 'other')),
  years_in_aba INTEGER CHECK (years_in_aba >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Index for faster lookups
CREATE INDEX idx_profiles_email ON profiles(email);

-- =====================================================
-- PROFILE SPECIALIZATIONS
-- BCBA specializations (ASD, early intervention, etc.)
-- =====================================================
CREATE TABLE profile_specializations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  specialization TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, specialization)
);

CREATE INDEX idx_profile_specializations_user ON profile_specializations(user_id);

-- =====================================================
-- PROFILE PREFERENCES
-- Practice preferences (revenue goals, time, budget, goals)
-- =====================================================
CREATE TABLE profile_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  revenue_goal TEXT CHECK (revenue_goal IN ('under_50k', '50k_100k', '100k_150k', '150k_250k', 'over_250k')),
  time_availability TEXT CHECK (time_availability IN ('part_time_10hrs', 'part_time_20hrs', 'full_time_30hrs', 'full_time_40hrs')),
  launch_budget TEXT CHECK (launch_budget IN ('under_5k', '5k_10k', '10k_25k', '25k_50k', 'over_50k')),
  practice_goals TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

CREATE TRIGGER update_profile_preferences_updated_at
  BEFORE UPDATE ON profile_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_profile_preferences_user ON profile_preferences(user_id);

-- =====================================================
-- PROFILE CONSTRAINTS
-- Red flags to avoid (insurance, regulatory complexity, etc.)
-- =====================================================
CREATE TABLE profile_constraints (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  constraint_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, constraint_type)
);

CREATE INDEX idx_profile_constraints_user ON profile_constraints(user_id);

-- =====================================================
-- MEMBERSHIPS
-- Track free vs paid tier status
-- =====================================================
CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tier TEXT NOT NULL CHECK (tier IN ('free', 'paid')),
  status TEXT NOT NULL CHECK (status IN ('active', 'cancelled', 'expired')) DEFAULT 'active',
  started_at TIMESTAMPTZ DEFAULT NOW(),
  ends_at TIMESTAMPTZ,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_memberships_updated_at
  BEFORE UPDATE ON memberships
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_memberships_user ON memberships(user_id);
CREATE INDEX idx_memberships_status ON memberships(user_id, status, started_at DESC);

-- =====================================================
-- USER ACTIVITY
-- Track bookmarks, quiz results, template downloads
-- =====================================================
CREATE TABLE user_activity (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('bookmark_track', 'unbookmark_track', 'quiz_completed', 'template_downloaded')),
  resource_type TEXT,
  resource_id TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_user_activity_user ON user_activity(user_id);
CREATE INDEX idx_user_activity_type ON user_activity(user_id, activity_type, created_at DESC);
CREATE INDEX idx_user_activity_resource ON user_activity(resource_type, resource_id);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Protect user data - users can only access their own data
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_specializations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_constraints ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_activity ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Profile specializations policies
CREATE POLICY "Users can view their own specializations"
  ON profile_specializations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own specializations"
  ON profile_specializations FOR ALL
  USING (auth.uid() = user_id);

-- Profile preferences policies
CREATE POLICY "Users can view their own preferences"
  ON profile_preferences FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own preferences"
  ON profile_preferences FOR ALL
  USING (auth.uid() = user_id);

-- Profile constraints policies
CREATE POLICY "Users can view their own constraints"
  ON profile_constraints FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own constraints"
  ON profile_constraints FOR ALL
  USING (auth.uid() = user_id);

-- Memberships policies (read-only for users)
CREATE POLICY "Users can view their own membership"
  ON memberships FOR SELECT
  USING (auth.uid() = user_id);

-- User activity policies
CREATE POLICY "Users can view their own activity"
  ON user_activity FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own activity"
  ON user_activity FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Function to get user's current membership tier
CREATE OR REPLACE FUNCTION get_user_tier(p_user_id UUID)
RETURNS TEXT AS $$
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
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user has access to premium content
CREATE OR REPLACE FUNCTION user_has_premium_access(p_user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (SELECT get_user_tier(p_user_id) = 'paid');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- INITIAL DATA
-- Create default free membership for new users
-- =====================================================

-- Trigger to create profile and free membership on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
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
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users table to create profile automatically
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- GRANTS
-- Ensure authenticated users can access their data
-- =====================================================

GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
