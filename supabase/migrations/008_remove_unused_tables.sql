-- Migration 008: Remove Unused Tables
-- This migration removes tables that were defined but never used in the application
-- Safe to run: These tables have zero references in the codebase

-- =====================================================
-- DROP UNUSED TABLES
-- =====================================================

-- Drop CEU Certificates table (feature not implemented)
DROP TABLE IF EXISTS public.ceu_certificates CASCADE;

-- Drop Profile Specializations table (never queried)
DROP TABLE IF EXISTS public.profile_specializations CASCADE;

-- Drop Profile Preferences table (never queried)
DROP TABLE IF EXISTS public.profile_preferences CASCADE;

-- Drop Profile Constraints table (never queried)
DROP TABLE IF EXISTS public.profile_constraints CASCADE;

-- =====================================================
-- VERIFICATION QUERIES
-- Run these to verify the cleanup
-- =====================================================

-- Verify tables were dropped (should return 0 rows)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name IN ('ceu_certificates', 'profile_specializations', 'profile_preferences', 'profile_constraints')
  ) THEN
    RAISE NOTICE 'WARNING: Some tables were not dropped successfully';
  ELSE
    RAISE NOTICE '✓ All unused tables successfully removed';
  END IF;
END $$;

-- List all remaining public tables
DO $$
DECLARE
  table_record RECORD;
BEGIN
  RAISE NOTICE '=== REMAINING PUBLIC TABLES ===';
  FOR table_record IN 
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public' 
    ORDER BY table_name
  LOOP
    RAISE NOTICE '  - %', table_record.table_name;
  END LOOP;
END $$;

-- =====================================================
-- RLS POLICY VERIFICATION
-- Check which tables might be missing RLS policies
-- =====================================================

DO $$
DECLARE
  table_record RECORD;
  policy_count INTEGER;
BEGIN
  RAISE NOTICE '=== RLS POLICY CHECK ===';
  FOR table_record IN 
    SELECT tablename 
    FROM pg_tables 
    WHERE schemaname = 'public'
    ORDER BY tablename
  LOOP
    SELECT COUNT(*) INTO policy_count
    FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = table_record.tablename;
    
    IF policy_count = 0 THEN
      RAISE NOTICE 'WARNING: Table "%" has no RLS policies', table_record.tablename;
    ELSE
      RAISE NOTICE '✓ Table "%" has % RLS policy(ies)', table_record.tablename, policy_count;
    END IF;
  END LOOP;
END $$;
