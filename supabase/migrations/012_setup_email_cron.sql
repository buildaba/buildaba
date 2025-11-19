-- Enable required extensions
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Create a function that invokes the process-email-queue Edge Function
create or replace function cron_process_email_queue()
returns void
language plpgsql
security definer
as $$
declare
  v_request_id bigint;
begin
  -- Use pg_net to call the Edge Function asynchronously
  -- The service role key will be set via Supabase secrets
  select net.http_post(
    url := 'https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
    ),
    body := '{}'::jsonb
  ) into v_request_id;
  
  raise notice 'Email queue process request initiated: %', v_request_id;
  
exception
  when others then
    raise warning 'Failed to process email queue: %', sqlerrm;
end;
$$;

-- Schedule the cron job to run every minute
-- First try to unschedule if exists (will fail silently if doesn't exist)
do $$
begin
  perform cron.unschedule('process-email-queue-every-minute');
exception
  when others then
    null;
end $$;

-- Create new cron job
select cron.schedule(
  'process-email-queue-every-minute',
  '* * * * *', -- Every minute
  $$select cron_process_email_queue();$$
);
