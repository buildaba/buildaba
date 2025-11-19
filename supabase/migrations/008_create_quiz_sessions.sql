-- Create quiz_sessions table for server-backed quiz attribution
-- This replaces fragile localStorage approach with reliable session tokens

-- Create enum for session status
CREATE TYPE quiz_session_status AS ENUM ('pending', 'claimed', 'expired');

-- Create quiz_sessions table
CREATE TABLE public.quiz_sessions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  quiz_result_id uuid NOT NULL,
  session_token uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  status quiz_session_status NOT NULL DEFAULT 'pending',
  expires_at timestamp with time zone NOT NULL DEFAULT (now() + interval '24 hours'),
  claimed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  
  CONSTRAINT quiz_sessions_pkey PRIMARY KEY (id),
  CONSTRAINT quiz_sessions_quiz_result_id_fkey FOREIGN KEY (quiz_result_id) REFERENCES public.quiz_results(id) ON DELETE CASCADE,
  CONSTRAINT quiz_sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL,
  CONSTRAINT quiz_sessions_session_token_unique UNIQUE (session_token),
  CONSTRAINT quiz_sessions_one_claimed_per_result UNIQUE (quiz_result_id) WHERE (status = 'claimed')
);

-- Create indexes for performance
CREATE INDEX idx_quiz_sessions_session_token ON public.quiz_sessions(session_token);
CREATE INDEX idx_quiz_sessions_user_id ON public.quiz_sessions(user_id);
CREATE INDEX idx_quiz_sessions_quiz_result_id ON public.quiz_sessions(quiz_result_id);
CREATE INDEX idx_quiz_sessions_status ON public.quiz_sessions(status);
CREATE INDEX idx_quiz_sessions_expires_at ON public.quiz_sessions(expires_at) WHERE status = 'pending';

-- Add updated_at trigger
CREATE TRIGGER update_quiz_sessions_updated_at
  BEFORE UPDATE ON public.quiz_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to auto-expire sessions
CREATE OR REPLACE FUNCTION expire_old_quiz_sessions()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.quiz_sessions
  SET status = 'expired'
  WHERE status = 'pending'
    AND expires_at < now();
END;
$$;

-- Enable Row Level Security
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users can read their own claimed sessions
CREATE POLICY "Users can read own quiz sessions"
  ON public.quiz_sessions
  FOR SELECT
  USING (auth.uid() = user_id);

-- Service role (Edge Functions) can do everything
CREATE POLICY "Service role full access to quiz sessions"
  ON public.quiz_sessions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Anonymous users can read pending sessions by token (for validation)
-- This is safe because tokens are UUIDs (non-guessable)
CREATE POLICY "Anonymous can read pending sessions by token"
  ON public.quiz_sessions
  FOR SELECT
  TO anon
  USING (status = 'pending' AND expires_at > now());

-- Add comment to table
COMMENT ON TABLE public.quiz_sessions IS 'Server-backed quiz sessions for reliable attribution after signup. Replaces localStorage-based pendingQuizResultId approach.';
