-- Migration: Add state column to quiz_responses table
-- Run this in your Supabase SQL Editor

-- Add state column to quiz_responses table
ALTER TABLE quiz_responses 
ADD COLUMN IF NOT EXISTS state VARCHAR(2);

-- Add comment for documentation
COMMENT ON COLUMN quiz_responses.state IS 'Two-letter state code (e.g., CA, NY, FL) where user primarily practices';

-- Optional: Create index for faster state-based queries
CREATE INDEX IF NOT EXISTS idx_quiz_responses_state ON quiz_responses(state);
