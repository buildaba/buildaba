-- Add strategic quiz fields to quiz_responses table
-- These new fields capture critical dimensions for accurate track recommendations

ALTER TABLE public.quiz_responses
ADD COLUMN IF NOT EXISTS buyer_preference text,
ADD COLUMN IF NOT EXISTS delivery_style text,
ADD COLUMN IF NOT EXISTS hipaa_comfort text,
ADD COLUMN IF NOT EXISTS speed_to_revenue text,
ADD COLUMN IF NOT EXISTS credentialing_willing text;

-- Add helpful comments
COMMENT ON COLUMN public.quiz_responses.buyer_preference IS 'Who the BCBA wants to help (parents, educators, practice_owners, trainees, multiple)';
COMMENT ON COLUMN public.quiz_responses.delivery_style IS 'Preferred service delivery style (one_on_one, group_training, consulting, project_based)';
COMMENT ON COLUMN public.quiz_responses.hipaa_comfort IS 'Comfort level with HIPAA/PHI handling (very_comfortable, somewhat_comfortable, not_comfortable, unsure)';
COMMENT ON COLUMN public.quiz_responses.speed_to_revenue IS 'Timeline for first revenue (asap, ninety_days, six_months, flexible)';
COMMENT ON COLUMN public.quiz_responses.credentialing_willing IS 'Willingness to go through insurance credentialing (yes, no, unsure)';
