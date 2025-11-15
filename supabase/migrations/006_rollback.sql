-- =====================================================
-- ROLLBACK MIGRATION FOR 006_security_and_schema_fixes.sql
-- ONLY RUN THIS IF THE MAIN MIGRATION CAUSES PROBLEMS
-- =====================================================
-- WARNING: This rollback restores the INSECURE policies
-- Only use this as a temporary measure if something breaks
-- =====================================================

-- =====================================================
-- PART 1: RESTORE PREVIOUS RLS POLICIES (INSECURE)
-- =====================================================

-- Restore profile_specializations policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own specializations" ON profile_specializations;
DROP POLICY IF EXISTS "Users can update their own specializations" ON profile_specializations;
DROP POLICY IF EXISTS "Users can delete their own specializations" ON profile_specializations;

CREATE POLICY "Users can manage their own specializations"
  ON profile_specializations FOR ALL
  USING (auth.uid() = user_id);

-- Restore profile_preferences policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own preferences" ON profile_preferences;
DROP POLICY IF EXISTS "Users can update their own preferences" ON profile_preferences;
DROP POLICY IF EXISTS "Users can delete their own preferences" ON profile_preferences;

CREATE POLICY "Users can manage their own preferences"
  ON profile_preferences FOR ALL
  USING (auth.uid() = user_id);

-- Restore profile_constraints policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own constraints" ON profile_constraints;
DROP POLICY IF EXISTS "Users can update their own constraints" ON profile_constraints;
DROP POLICY IF EXISTS "Users can delete their own constraints" ON profile_constraints;

CREATE POLICY "Users can manage their own constraints"
  ON profile_constraints FOR ALL
  USING (auth.uid() = user_id);

-- Restore certification_cycles policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own certification cycles" ON certification_cycles;
DROP POLICY IF EXISTS "Users can update their own certification cycles" ON certification_cycles;
DROP POLICY IF EXISTS "Users can delete their own certification cycles" ON certification_cycles;

CREATE POLICY "Users can manage their own certification cycles"
  ON certification_cycles FOR ALL
  USING (auth.uid() = user_id);

-- Restore ceu_entries policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own CEU entries" ON ceu_entries;
DROP POLICY IF EXISTS "Users can update their own CEU entries" ON ceu_entries;
DROP POLICY IF EXISTS "Users can delete their own CEU entries" ON ceu_entries;

CREATE POLICY "Users can manage their own CEU entries"
  ON ceu_entries FOR ALL
  USING (auth.uid() = user_id);

-- Restore ceu_certificates policies (insecure version)
DROP POLICY IF EXISTS "Users can insert their own certificates" ON ceu_certificates;
DROP POLICY IF EXISTS "Users can update their own certificates" ON ceu_certificates;
DROP POLICY IF EXISTS "Users can delete their own certificates" ON ceu_certificates;

CREATE POLICY "Users can manage their own certificates"
  ON ceu_certificates FOR ALL
  USING (auth.uid() = user_id);

-- =====================================================
-- PART 2: REMOVE CEU OWNERSHIP CHECK TRIGGER
-- =====================================================

DROP TRIGGER IF EXISTS enforce_ceu_entry_ownership ON ceu_entries;
DROP FUNCTION IF EXISTS check_ceu_entry_ownership();

-- =====================================================
-- PART 3: REMOVE NEW TABLES (IF NEEDED)
-- =====================================================

-- Uncomment these ONLY if you want to remove the new tables
-- WARNING: This will delete all data in these tables!
/*
DROP TABLE IF EXISTS quiz_results CASCADE;
DROP TABLE IF EXISTS practice_setup_profile CASCADE;
DROP TABLE IF EXISTS affiliate_tracking CASCADE;
DROP TABLE IF EXISTS compliance_content CASCADE;
*/

-- =====================================================
-- ROLLBACK COMPLETE
-- =====================================================

-- After running this rollback:
-- 1. Your database is back to the previous (INSECURE) state
-- 2. The security vulnerabilities are RESTORED
-- 3. You should investigate why the main migration failed
-- 4. Contact support before proceeding

SELECT 'Rollback completed. WARNING: Security vulnerabilities have been restored!' as status;
