#!/bin/bash

# Email Queue Processor Cron Job
# Runs every minute to send scheduled emails

echo "[$(date)] Processing email queue..."

# Call the process-email-queue Edge Function
response=$(curl -s -X POST "https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue" \
  -H "Authorization: Bearer ${VITE_SUPABASE_ANON_KEY}" \
  -H "Content-Type: application/json" \
  -d '{}')

echo "[$(date)] Response: $response"

# Sleep for 60 seconds before next run
sleep 60
