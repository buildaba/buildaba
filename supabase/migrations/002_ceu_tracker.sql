-- CEU Tracker Schema for Build ABA
-- Tracks BCBA continuing education units with BACB compliance requirements

-- =====================================================
-- CERTIFICATION CYCLES
-- Track 2-year BACB recertification cycles
-- =====================================================
CREATE TABLE certification_cycles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  credential_type TEXT NOT NULL CHECK (credential_type IN ('BACB_BCBA', 'BACB_BCaBA', 'state_license', 'other')),
  credential_name TEXT, -- e.g., "Florida State License"
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  
  -- BACB requirements (32 total: 4 ethics, 3 supervision, 2 cultural responsiveness, 23+ general)
  required_total_hours NUMERIC(4,1) DEFAULT 32.0,
  required_ethics_hours NUMERIC(4,1) DEFAULT 4.0,
  required_supervision_hours NUMERIC(4,1) DEFAULT 3.0,
  required_cultural_responsiveness_hours NUMERIC(4,1) DEFAULT 2.0,
  
  is_current BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_certification_cycles_updated_at
  BEFORE UPDATE ON certification_cycles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_certification_cycles_user ON certification_cycles(user_id);
CREATE INDEX idx_certification_cycles_current ON certification_cycles(user_id, is_current);

-- =====================================================
-- CEU ENTRIES
-- Individual continuing education course entries
-- =====================================================
CREATE TABLE ceu_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cycle_id UUID NOT NULL REFERENCES certification_cycles(id) ON DELETE CASCADE,
  
  -- Course details
  course_name TEXT NOT NULL,
  provider_name TEXT NOT NULL,
  ace_provider_number TEXT, -- BACB ACE provider number
  instructor_name TEXT,
  date_completed DATE NOT NULL,
  hours NUMERIC(4,1) NOT NULL CHECK (hours > 0),
  
  -- BACB category classification
  category TEXT NOT NULL CHECK (category IN ('ethics', 'supervision', 'cultural_responsiveness', 'general')),
  
  -- Learning objectives and notes
  learning_objectives TEXT,
  notes TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_ceu_entries_updated_at
  BEFORE UPDATE ON ceu_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_ceu_entries_user ON ceu_entries(user_id);
CREATE INDEX idx_ceu_entries_cycle ON ceu_entries(cycle_id);
CREATE INDEX idx_ceu_entries_category ON ceu_entries(user_id, category);
CREATE INDEX idx_ceu_entries_date ON ceu_entries(user_id, date_completed DESC);

-- =====================================================
-- CEU CERTIFICATES (PREMIUM FEATURE)
-- Store uploaded certificate PDFs for audit protection
-- =====================================================
CREATE TABLE ceu_certificates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ceu_entry_id UUID NOT NULL REFERENCES ceu_entries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- File storage
  file_url TEXT NOT NULL, -- Supabase storage URL
  file_name TEXT NOT NULL,
  file_size_bytes INTEGER,
  mime_type TEXT,
  
  -- OCR extracted text (premium feature)
  ocr_text TEXT,
  
  -- Audit readiness flag
  audit_ready BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ceu_certificates_entry ON ceu_certificates(ceu_entry_id);
CREATE INDEX idx_ceu_certificates_user ON ceu_certificates(user_id);

-- =====================================================
-- ROW LEVEL SECURITY POLICIES
-- Users can only access their own CEU data
-- =====================================================

ALTER TABLE certification_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ceu_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ceu_certificates ENABLE ROW LEVEL SECURITY;

-- Certification cycles policies
CREATE POLICY "Users can view their own certification cycles"
  ON certification_cycles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own certification cycles"
  ON certification_cycles FOR ALL
  USING (auth.uid() = user_id);

-- CEU entries policies
CREATE POLICY "Users can view their own CEU entries"
  ON ceu_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own CEU entries"
  ON ceu_entries FOR ALL
  USING (auth.uid() = user_id);

-- CEU certificates policies (premium feature - enforced at application level)
CREATE POLICY "Users can view their own certificates"
  ON ceu_certificates FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own certificates"
  ON ceu_certificates FOR ALL
  USING (auth.uid() = user_id);

-- =====================================================
-- HELPER FUNCTIONS
-- Calculate CEU progress for a certification cycle
-- =====================================================

CREATE OR REPLACE FUNCTION get_ceu_progress(p_cycle_id UUID)
RETURNS TABLE (
  total_hours NUMERIC,
  ethics_hours NUMERIC,
  supervision_hours NUMERIC,
  cultural_responsiveness_hours NUMERIC,
  general_hours NUMERIC,
  total_entries INTEGER
) AS $$
BEGIN
  SET search_path = public, extensions;
  RETURN QUERY
  SELECT 
    COALESCE(SUM(hours), 0) as total_hours,
    COALESCE(SUM(CASE WHEN category = 'ethics' THEN hours ELSE 0 END), 0) as ethics_hours,
    COALESCE(SUM(CASE WHEN category = 'supervision' THEN hours ELSE 0 END), 0) as supervision_hours,
    COALESCE(SUM(CASE WHEN category = 'cultural_responsiveness' THEN hours ELSE 0 END), 0) as cultural_responsiveness_hours,
    COALESCE(SUM(CASE WHEN category = 'general' THEN hours ELSE 0 END), 0) as general_hours,
    COUNT(*)::INTEGER as total_entries
  FROM ceu_entries
  WHERE cycle_id = p_cycle_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if cycle requirements are met
CREATE OR REPLACE FUNCTION check_cycle_completion(p_cycle_id UUID)
RETURNS TABLE (
  is_complete BOOLEAN,
  total_progress NUMERIC,
  ethics_progress NUMERIC,
  supervision_progress NUMERIC,
  cultural_responsiveness_progress NUMERIC,
  missing_categories TEXT[]
) AS $$
DECLARE
  v_cycle certification_cycles%ROWTYPE;
  v_progress RECORD;
  v_missing TEXT[] := ARRAY[]::TEXT[];
BEGIN
  SET search_path = public, extensions;
  
  -- Get cycle requirements
  SELECT * INTO v_cycle FROM certification_cycles WHERE id = p_cycle_id;
  
  -- Get current progress
  SELECT * INTO v_progress FROM get_ceu_progress(p_cycle_id);
  
  -- Check for missing categories
  IF v_progress.ethics_hours < v_cycle.required_ethics_hours THEN
    v_missing := array_append(v_missing, 'ethics');
  END IF;
  
  IF v_progress.supervision_hours < v_cycle.required_supervision_hours THEN
    v_missing := array_append(v_missing, 'supervision');
  END IF;
  
  IF v_progress.cultural_responsiveness_hours < v_cycle.required_cultural_responsiveness_hours THEN
    v_missing := array_append(v_missing, 'cultural_responsiveness');
  END IF;
  
  IF v_progress.total_hours < v_cycle.required_total_hours THEN
    v_missing := array_append(v_missing, 'general');
  END IF;
  
  RETURN QUERY SELECT
    (array_length(v_missing, 1) IS NULL) as is_complete,
    (v_progress.total_hours / v_cycle.required_total_hours * 100) as total_progress,
    (v_progress.ethics_hours / v_cycle.required_ethics_hours * 100) as ethics_progress,
    (v_progress.supervision_hours / v_cycle.required_supervision_hours * 100) as supervision_progress,
    (v_progress.cultural_responsiveness_hours / v_cycle.required_cultural_responsiveness_hours * 100) as cultural_responsiveness_progress,
    v_missing as missing_categories;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- STORAGE BUCKET FOR CERTIFICATES (PREMIUM)
-- Run in Supabase Storage UI or via SQL
-- =====================================================

-- Create storage bucket for CEU certificates
INSERT INTO storage.buckets (id, name, public)
VALUES ('ceu-certificates', 'ceu-certificates', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies - users can only access their own certificates
CREATE POLICY "Users can upload their own certificates"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'ceu-certificates' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view their own certificates"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'ceu-certificates'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own certificates"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'ceu-certificates'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
