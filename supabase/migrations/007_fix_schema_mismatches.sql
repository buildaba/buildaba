-- =====================================================
-- FIX SCHEMA MISMATCHES IN QUIZ_RESPONSES TABLE
-- =====================================================
-- This migration corrects two schema issues:
-- 1. hours_per_week should be TEXT (stores values like '<5', '5-10', etc.)
--    but was incorrectly defined as INTEGER in migration 001
-- 2. state column must exist (code depends on it) but wasn't added until migration 006
--
-- This is a forward-only corrective migration that:
-- - Safely converts hours_per_week from INTEGER to TEXT if needed
-- - Ensures state column exists
-- - Is idempotent and safe to run multiple times
-- =====================================================

-- =====================================================
-- PART 1: Fix hours_per_week data type
-- =====================================================

DO $$ 
DECLARE
  column_type TEXT;
BEGIN
  -- Check current data type of hours_per_week column
  SELECT data_type INTO column_type
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'quiz_responses'
    AND column_name = 'hours_per_week';

  -- If the column exists and is INTEGER, convert it to TEXT
  IF column_type = 'integer' THEN
    RAISE NOTICE 'Converting hours_per_week from INTEGER to TEXT';
    ALTER TABLE public.quiz_responses 
      ALTER COLUMN hours_per_week TYPE TEXT 
      USING hours_per_week::text;
  ELSIF column_type = 'text' OR column_type = 'character varying' THEN
    RAISE NOTICE 'hours_per_week is already TEXT type - no conversion needed';
  ELSE
    RAISE NOTICE 'hours_per_week column not found or has unexpected type: %', column_type;
  END IF;
END $$;

-- =====================================================
-- PART 2: Ensure state column exists
-- =====================================================

-- Add state column if it doesn't exist
ALTER TABLE public.quiz_responses 
  ADD COLUMN IF NOT EXISTS state VARCHAR(2);

-- Add helpful comment
COMMENT ON COLUMN public.quiz_responses.state IS 'Two-letter US state code for practice location';

-- =====================================================
-- VERIFICATION
-- =====================================================

-- Verify the schema is now correct
DO $$
DECLARE
  hours_type TEXT;
  state_exists BOOLEAN;
BEGIN
  -- Check hours_per_week type
  SELECT data_type INTO hours_type
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'quiz_responses'
    AND column_name = 'hours_per_week';

  -- Check state column exists
  SELECT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'quiz_responses'
      AND column_name = 'state'
  ) INTO state_exists;

  -- Report results
  IF hours_type IN ('text', 'character varying') AND state_exists THEN
    RAISE NOTICE '✓ Schema verification passed: hours_per_week is TEXT and state column exists';
  ELSE
    RAISE WARNING '✗ Schema verification failed: hours_per_week type=%, state exists=%', hours_type, state_exists;
  END IF;
END $$;
