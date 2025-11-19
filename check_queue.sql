SELECT id, user_id, sequence_id, status, scheduled_for 
FROM email_queue 
WHERE status = 'pending' 
ORDER BY scheduled_for 
LIMIT 5;
