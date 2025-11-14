-- Add credentialing_willing field to quiz_responses table
-- This field captures whether user is willing to complete insurance credentialing process (3-6 months)
-- Critical for gating clinical tracks that require insurance billing

ALTER TABLE public.quiz_responses
ADD COLUMN IF NOT EXISTS credentialing_willing text;

-- Add helpful comment
COMMENT ON COLUMN public.quiz_responses.credentialing_willing IS 'Willingness to complete insurance credentialing (yes, no, already_credentialed, unsure)';
