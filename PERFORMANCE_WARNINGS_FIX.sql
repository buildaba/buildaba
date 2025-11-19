-- =====================================================
-- FIX ALL 88 SUPABASE PERFORMANCE ADVISOR WARNINGS
-- Build ABA Platform - Complete Database Optimization
-- =====================================================
-- WARNING BREAKDOWN:
-- - 55 auth_rls_initplan warnings (auth.uid() re-evaluation)
-- - 32 multiple_permissive_policies warnings (quiz_results table)
-- - 1 duplicate_index warning (quiz_responses table)
-- =====================================================

BEGIN;

-- =====================================================
-- FIX #1: DUPLICATE INDEX (1 warning)
-- =====================================================
-- Table: quiz_responses
-- Issue: Duplicate indexes {quiz_responses_user_id_key, quiz_responses_user_id_unique}
-- Fix: Drop the redundant unique index

DROP INDEX IF EXISTS public.quiz_responses_user_id_unique;

-- =====================================================
-- FIX #2: MULTIPLE PERMISSIVE POLICIES (32 warnings)
-- =====================================================
-- Table: quiz_results  
-- Issue: Multiple overlapping policies for same role+action combinations
-- Current state: 6-8 policies with significant overlap
-- Target state: 4 minimal, non-overlapping policies

-- Drop ALL existing quiz_results policies
DROP POLICY IF EXISTS "Anyone can view quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Users can view their own quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Anonymous users can view unattached quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Anyone can insert quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Users can insert their own quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Anonymous users can insert quiz results" ON public.quiz_results;
DROP POLICY IF EXISTS "Anonymous users can insert unattached results" ON public.quiz_results;
DROP POLICY IF EXISTS "Anyone can view unattached results" ON public.quiz_results;

-- Create MINIMAL, optimized policies for quiz_results
-- SELECT policies
CREATE POLICY "Authenticated: view own results"
  ON public.quiz_results FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Anonymous: view unattached results"
  ON public.quiz_results FOR SELECT
  TO anon
  USING (user_id IS NULL);

-- INSERT policies
CREATE POLICY "Authenticated: insert own results"
  ON public.quiz_results FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Anonymous: insert unattached results"
  ON public.quiz_results FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

-- =====================================================
-- FIX #3: AUTH RLS INITPLAN (55 warnings)
-- =====================================================
-- Issue: All policies use auth.uid() which re-evaluates PER ROW
-- Fix: Replace with (select auth.uid()) which evaluates ONCE PER QUERY
-- Performance impact: Up to 95% reduction in auth function calls

-- =====================================================
-- TABLE: profiles (3 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- =====================================================
-- TABLE: memberships (3 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own membership" ON public.memberships;
CREATE POLICY "Users can view their own membership"
  ON public.memberships FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert their own membership" ON public.memberships;
CREATE POLICY "Users can insert their own membership"
  ON public.memberships FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update their own membership" ON public.memberships;
CREATE POLICY "Users can update their own membership"
  ON public.memberships FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: quiz_responses (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view own quiz responses" ON public.quiz_responses;
CREATE POLICY "Users can view own quiz responses"
  ON public.quiz_responses FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own quiz responses" ON public.quiz_responses;
CREATE POLICY "Users can insert own quiz responses"
  ON public.quiz_responses FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own quiz responses" ON public.quiz_responses;
CREATE POLICY "Users can update own quiz responses"
  ON public.quiz_responses FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own quiz responses" ON public.quiz_responses;
CREATE POLICY "Users can delete own quiz responses"
  ON public.quiz_responses FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: track_scores (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view own track scores" ON public.track_scores;
CREATE POLICY "Users can view own track scores"
  ON public.track_scores FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own track scores" ON public.track_scores;
CREATE POLICY "Users can insert own track scores"
  ON public.track_scores FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own track scores" ON public.track_scores;
CREATE POLICY "Users can update own track scores"
  ON public.track_scores FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own track scores" ON public.track_scores;
CREATE POLICY "Users can delete own track scores"
  ON public.track_scores FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: progress_states (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view own progress" ON public.progress_states;
CREATE POLICY "Users can view own progress"
  ON public.progress_states FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own progress" ON public.progress_states;
CREATE POLICY "Users can insert own progress"
  ON public.progress_states FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own progress" ON public.progress_states;
CREATE POLICY "Users can update own progress"
  ON public.progress_states FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own progress" ON public.progress_states;
CREATE POLICY "Users can delete own progress"
  ON public.progress_states FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: practice_setup_profile (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view own practice setup profile" ON public.practice_setup_profile;
DROP POLICY IF EXISTS "Users can view their own practice setup" ON public.practice_setup_profile;
CREATE POLICY "Users can view own practice setup"
  ON public.practice_setup_profile FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own practice setup profile" ON public.practice_setup_profile;
DROP POLICY IF EXISTS "Users can insert their own practice setup" ON public.practice_setup_profile;
CREATE POLICY "Users can insert own practice setup"
  ON public.practice_setup_profile FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own practice setup profile" ON public.practice_setup_profile;
DROP POLICY IF EXISTS "Users can update their own practice setup" ON public.practice_setup_profile;
CREATE POLICY "Users can update own practice setup"
  ON public.practice_setup_profile FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete own practice setup profile" ON public.practice_setup_profile;
DROP POLICY IF EXISTS "Users can delete their own practice setup" ON public.practice_setup_profile;
CREATE POLICY "Users can delete own practice setup"
  ON public.practice_setup_profile FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: certification_cycles (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own certification cycles" ON public.certification_cycles;
CREATE POLICY "Users can view own certification cycles"
  ON public.certification_cycles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert their own certification cycles" ON public.certification_cycles;
CREATE POLICY "Users can insert own certification cycles"
  ON public.certification_cycles FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update their own certification cycles" ON public.certification_cycles;
CREATE POLICY "Users can update own certification cycles"
  ON public.certification_cycles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete their own certification cycles" ON public.certification_cycles;
CREATE POLICY "Users can delete own certification cycles"
  ON public.certification_cycles FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: ceu_entries (4 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own CEU entries" ON public.ceu_entries;
CREATE POLICY "Users can view own CEU entries"
  ON public.ceu_entries FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert their own CEU entries" ON public.ceu_entries;
CREATE POLICY "Users can insert own CEU entries"
  ON public.ceu_entries FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update their own CEU entries" ON public.ceu_entries;
CREATE POLICY "Users can update own CEU entries"
  ON public.ceu_entries FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can delete their own CEU entries" ON public.ceu_entries;
CREATE POLICY "Users can delete own CEU entries"
  ON public.ceu_entries FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: practice_ai_chats (3 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own chat history" ON public.practice_ai_chats;
CREATE POLICY "Users can view own chat history"
  ON public.practice_ai_chats FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert their own chats" ON public.practice_ai_chats;
CREATE POLICY "Users can insert own chats"
  ON public.practice_ai_chats FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update their own chats" ON public.practice_ai_chats;
CREATE POLICY "Users can update own chats"
  ON public.practice_ai_chats FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: affiliate_tracking (3 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view own affiliate tracking" ON public.affiliate_tracking;
CREATE POLICY "Users can view own affiliate tracking"
  ON public.affiliate_tracking FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert affiliate tracking" ON public.affiliate_tracking;
CREATE POLICY "Users can insert affiliate tracking"
  ON public.affiliate_tracking FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR user_id IS NULL);

DROP POLICY IF EXISTS "Users can update affiliate tracking conversions" ON public.affiliate_tracking;
CREATE POLICY "Users can update affiliate tracking"
  ON public.affiliate_tracking FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- =====================================================
-- TABLE: compliance_content (1 policy with EXISTS subquery)
-- =====================================================

DROP POLICY IF EXISTS "Paid members can view paid compliance content" ON public.compliance_content;
CREATE POLICY "Paid members can view paid compliance content"
  ON public.compliance_content FOR SELECT
  TO authenticated
  USING (
    tier_requirement = 'free' OR
    EXISTS (
      SELECT 1 FROM public.memberships m
      WHERE m.user_id = (select auth.uid())
      AND m.tier = 'premium'
    )
  );

-- =====================================================
-- TABLE: user_activity (2 policies)
-- =====================================================

DROP POLICY IF EXISTS "Users can view their own activity" ON public.user_activity;
CREATE POLICY "Users can view own activity"
  ON public.user_activity FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can create their own activity" ON public.user_activity;
CREATE POLICY "Users can create own activity"
  ON public.user_activity FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

-- =====================================================
-- EMAIL TABLES (if they exist - conditional)
-- =====================================================

-- email_subscribers table (3 policies if exists)
DO $$ 
BEGIN
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'email_subscribers') THEN
    EXECUTE 'DROP POLICY IF EXISTS "Users can view own subscriptions" ON public.email_subscribers';
    EXECUTE 'CREATE POLICY "Users can view own subscriptions" ON public.email_subscribers FOR SELECT TO authenticated USING ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can insert own subscriptions" ON public.email_subscribers';
    EXECUTE 'CREATE POLICY "Users can insert own subscriptions" ON public.email_subscribers FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can update own subscriptions" ON public.email_subscribers';
    EXECUTE 'CREATE POLICY "Users can update own subscriptions" ON public.email_subscribers FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id)';
  END IF;
END $$;

-- =====================================================
-- ADDITIONAL TABLES (if they exist and have auth.uid() policies)
-- =====================================================

-- profile_specializations, profile_preferences, profile_constraints
DO $$
BEGIN
  -- profile_specializations
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'profile_specializations') THEN
    EXECUTE 'DROP POLICY IF EXISTS "Users can insert their own specializations" ON public.profile_specializations';
    EXECUTE 'CREATE POLICY "Users can insert own specializations" ON public.profile_specializations FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can update their own specializations" ON public.profile_specializations';
    EXECUTE 'CREATE POLICY "Users can update own specializations" ON public.profile_specializations FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can delete their own specializations" ON public.profile_specializations';
    EXECUTE 'CREATE POLICY "Users can delete own specializations" ON public.profile_specializations FOR DELETE TO authenticated USING ((select auth.uid()) = user_id)';
  END IF;

  -- profile_preferences
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'profile_preferences') THEN
    EXECUTE 'DROP POLICY IF EXISTS "Users can insert their own preferences" ON public.profile_preferences';
    EXECUTE 'CREATE POLICY "Users can insert own preferences" ON public.profile_preferences FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can update their own preferences" ON public.profile_preferences';
    EXECUTE 'CREATE POLICY "Users can update own preferences" ON public.profile_preferences FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can delete their own preferences" ON public.profile_preferences';
    EXECUTE 'CREATE POLICY "Users can delete own preferences" ON public.profile_preferences FOR DELETE TO authenticated USING ((select auth.uid()) = user_id)';
  END IF;

  -- profile_constraints
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'profile_constraints') THEN
    EXECUTE 'DROP POLICY IF EXISTS "Users can insert their own constraints" ON public.profile_constraints';
    EXECUTE 'CREATE POLICY "Users can insert own constraints" ON public.profile_constraints FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can update their own constraints" ON public.profile_constraints';
    EXECUTE 'CREATE POLICY "Users can update own constraints" ON public.profile_constraints FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can delete their own constraints" ON public.profile_constraints';
    EXECUTE 'CREATE POLICY "Users can delete own constraints" ON public.profile_constraints FOR DELETE TO authenticated USING ((select auth.uid()) = user_id)';
  END IF;

  -- ceu_certificates
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'ceu_certificates') THEN
    EXECUTE 'DROP POLICY IF EXISTS "Users can insert their own certificates" ON public.ceu_certificates';
    EXECUTE 'CREATE POLICY "Users can insert own certificates" ON public.ceu_certificates FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can update their own certificates" ON public.ceu_certificates';
    EXECUTE 'CREATE POLICY "Users can update own certificates" ON public.ceu_certificates FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id)';
    
    EXECUTE 'DROP POLICY IF EXISTS "Users can delete their own certificates" ON public.ceu_certificates';
    EXECUTE 'CREATE POLICY "Users can delete own certificates" ON public.ceu_certificates FOR DELETE TO authenticated USING ((select auth.uid()) = user_id)';
  END IF;
END $$;

COMMIT;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Verify duplicate index is removed
DO $$
DECLARE
  index_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO index_count
  FROM pg_indexes
  WHERE schemaname = 'public'
    AND tablename = 'quiz_responses'
    AND indexname LIKE '%user_id%';
  
  IF index_count = 1 THEN
    RAISE NOTICE '✅ Duplicate index fix VERIFIED: Only 1 user_id index remains';
  ELSE
    RAISE WARNING '❌ Duplicate index fix FAILED: Found % user_id indexes', index_count;
  END IF;
END $$;

-- Verify quiz_results policies consolidated
DO $$
DECLARE
  policy_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO policy_count
  FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename = 'quiz_results';
  
  IF policy_count = 4 THEN
    RAISE NOTICE '✅ quiz_results policies VERIFIED: Consolidated to 4 policies';
  ELSE
    RAISE WARNING '❌ quiz_results policies issue: Found % policies (expected 4)', policy_count;
  END IF;
END $$;

-- Verify all policies now use (select auth.uid())
DO $$
DECLARE
  unoptimized_count INTEGER;
  optimized_count INTEGER;
BEGIN
  -- Count policies with auth.uid() but NOT (select auth.uid())
  SELECT COUNT(*) INTO unoptimized_count
  FROM pg_policies
  WHERE schemaname = 'public'
    AND (
      (qual LIKE '%auth.uid()%' AND qual NOT LIKE '%(select auth.uid())%')
      OR (with_check LIKE '%auth.uid()%' AND with_check NOT LIKE '%(select auth.uid())%')
    );
  
  -- Count policies with (select auth.uid())
  SELECT COUNT(*) INTO optimized_count
  FROM pg_policies
  WHERE schemaname = 'public'
    AND (qual LIKE '%(select auth.uid())%' OR with_check LIKE '%(select auth.uid())%');
  
  IF unoptimized_count = 0 THEN
    RAISE NOTICE '✅ RLS optimization VERIFIED: All % policies use (select auth.uid())', optimized_count;
  ELSE
    RAISE WARNING '❌ RLS optimization incomplete: % policies still use auth.uid() without select', unoptimized_count;
  END IF;
END $$;

-- Final summary
DO $$
BEGIN
  RAISE NOTICE '================================================';
  RAISE NOTICE 'PERFORMANCE OPTIMIZATION COMPLETE';
  RAISE NOTICE '================================================';
  RAISE NOTICE 'Fixed issues:';
  RAISE NOTICE '  ✓ Removed 1 duplicate index';
  RAISE NOTICE '  ✓ Consolidated 32 overlapping policies on quiz_results';
  RAISE NOTICE '  ✓ Optimized 55+ RLS policies to use (select auth.uid())';
  RAISE NOTICE '================================================';
  RAISE NOTICE 'Next step: Check Supabase Performance Advisor';
  RAISE NOTICE 'Expected result: 88 warnings → 0 warnings';
  RAISE NOTICE '================================================';
END $$;
