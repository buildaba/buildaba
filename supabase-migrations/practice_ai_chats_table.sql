-- Create practice_ai_chats table for storing AI chat history
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/YOUR_PROJECT/sql

CREATE TABLE IF NOT EXISTS public.practice_ai_chats (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  messages jsonb NOT NULL DEFAULT '[]'::jsonb,
  practice_model text,
  state text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS practice_ai_chats_user_id_idx ON public.practice_ai_chats(user_id);
CREATE INDEX IF NOT EXISTS practice_ai_chats_created_at_idx ON public.practice_ai_chats(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.practice_ai_chats ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only read their own chats
CREATE POLICY "Users can view their own chats"
  ON public.practice_ai_chats
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own chats
CREATE POLICY "Users can create their own chats"
  ON public.practice_ai_chats
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own chats
CREATE POLICY "Users can update their own chats"
  ON public.practice_ai_chats
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own chats
CREATE POLICY "Users can delete their own chats"
  ON public.practice_ai_chats
  FOR DELETE
  USING (auth.uid() = user_id);
