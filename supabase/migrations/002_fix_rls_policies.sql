-- ⚠️ MANUAL HOTFIX ONLY - DO NOT RUN ON FRESH DEPLOYMENTS
-- This migration is for EXISTING Supabase databases that were created
-- with the old vulnerable RLS policies. Fresh deployments should skip this.
--
-- SECURITY FIX: Add WITH CHECK clauses to UPDATE policies
-- This prevents users from changing user_id to another user's ID
-- and tampering with other users' data

-- Drop existing policies (they may lack WITH CHECK or DELETE policies)
DROP POLICY IF EXISTS "Users can update own quiz responses" ON quiz_responses;
DROP POLICY IF EXISTS "Users can update own progress" ON progress_states;
DROP POLICY IF EXISTS "Users can update own track scores" ON track_scores;
DROP POLICY IF EXISTS "Users can delete own quiz responses" ON quiz_responses;
DROP POLICY IF EXISTS "Users can delete own progress" ON progress_states;
DROP POLICY IF EXISTS "Users can delete own track scores" ON track_scores;

-- Recreate UPDATE policies with WITH CHECK clause (prevents user_id tampering)
CREATE POLICY "Users can update own quiz responses"
  ON quiz_responses FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON progress_states FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own track scores"
  ON track_scores FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Add DELETE policies for user data management
CREATE POLICY "Users can delete own quiz responses"
  ON quiz_responses FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON progress_states FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own track scores"
  ON track_scores FOR DELETE
  USING (auth.uid() = user_id);
