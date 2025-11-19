// Test script for Build ABA email automation system
// This script tests the full email flow: enroll user → queue emails → process queue → send via AgentMail

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function testEmailSystem() {
  console.log("🧪 Testing Build ABA Email Automation System\n");

  // Step 1: Check campaigns exist
  console.log("Step 1: Checking email campaigns...");
  const { data: campaigns, error: campaignError } = await supabase
    .from("email_campaigns")
    .select("id, name, trigger_type, status");

  if (campaignError) {
    console.error("❌ Error fetching campaigns:", campaignError);
    return;
  }

  console.log(`✅ Found ${campaigns.length} campaigns:`);
  campaigns.forEach((c) => console.log(`   - ${c.name} (${c.trigger_type})`));

  // Step 2: Check sequences
  console.log("\nStep 2: Checking email sequences...");
  const { data: sequences, error: seqError } = await supabase
    .from("email_sequences")
    .select("campaign_id, sequence_order, delay_hours, subject_template")
    .order("campaign_id", { ascending: true })
    .order("sequence_order", { ascending: true });

  if (seqError) {
    console.error("❌ Error fetching sequences:", seqError);
    return;
  }

  console.log(
    `✅ Found ${sequences.length} email sequences across all campaigns`,
  );

  // Group by campaign
  const seqByCampaign = sequences.reduce((acc, seq) => {
    const campaign = campaigns.find((c) => c.id === seq.campaign_id);
    if (!acc[campaign.name]) acc[campaign.name] = [];
    acc[campaign.name].push(seq);
    return acc;
  }, {});

  Object.entries(seqByCampaign).forEach(([name, seqs]) => {
    console.log(`\n   ${name}:`);
    seqs.forEach((s) =>
      console.log(
        `      ${s.sequence_order}. ${s.subject_template} (${s.delay_hours}h delay)`,
      ),
    );
  });

  // Step 3: Check for enrolled users
  console.log("\n\nStep 3: Checking enrolled users...");
  const { data: enrollments, error: enrollError } = await supabase
    .from("email_enrollments")
    .select("id, user_id, status, enrolled_at");

  if (enrollError) {
    console.error("❌ Error fetching enrollments:", enrollError);
    return;
  }

  console.log(`✅ Found ${enrollments.length} active enrollments`);

  if (enrollments.length === 0) {
    console.log("\n⚠️  No users enrolled yet!");
    console.log("   To test the system:");
    console.log("   1. Sign up at the app (complete the quiz)");
    console.log(
      "   2. This will automatically enroll you in the onboarding campaign",
    );
    console.log("   3. Run this script again to see queued emails");
    return;
  }

  // Step 4: Check email queue
  console.log("\nStep 4: Checking email queue...");
  const { data: queuedEmails, error: queueError } = await supabase
    .from("email_queue")
    .select("id, user_id, status, scheduled_for, retry_count")
    .order("scheduled_for", { ascending: true });

  if (queueError) {
    console.error("❌ Error fetching queue:", queueError);
    return;
  }

  console.log(`✅ Found ${queuedEmails.length} emails in queue:`);

  const statusCounts = queuedEmails.reduce((acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  }, {});

  Object.entries(statusCounts).forEach(([status, count]) => {
    console.log(`   - ${status}: ${count}`);
  });

  // Show next 5 pending emails
  const pendingEmails = queuedEmails
    .filter((e) => e.status === "pending")
    .slice(0, 5);
  if (pendingEmails.length > 0) {
    console.log("\n   Next pending emails:");
    pendingEmails.forEach((e, i) => {
      const scheduledDate = new Date(e.scheduled_for);
      const now = new Date();
      const isReady = scheduledDate <= now;
      console.log(
        `      ${i + 1}. ${isReady ? "✓" : "○"} Scheduled: ${scheduledDate.toLocaleString()}`,
      );
    });
  }

  // Step 5: Manually trigger queue processor
  console.log("\n\nStep 5: Triggering queue processor...");
  console.log("   Calling process-email-queue Edge Function...");

  const response = await fetch(
    "https://zunkcnvoalnibzeiogiw.supabase.co/functions/v1/process-email-queue",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
      },
      body: "{}",
    },
  );

  const result = await response.json();
  console.log("   Response:", result);

  if (result.processed > 0) {
    console.log(`\n✅ Successfully processed ${result.processed} emails!`);
  } else {
    console.log(
      "\n⏳ No emails ready to send yet (check scheduled times above)",
    );
  }

  // Step 6: Check sent email logs
  console.log("\nStep 6: Checking sent email logs...");
  const { data: logs, error: logError } = await supabase
    .from("email_logs")
    .select("id, email_address, subject, sent_at")
    .order("sent_at", { ascending: false })
    .limit(10);

  if (logError) {
    console.error("❌ Error fetching logs:", logError);
    return;
  }

  console.log(`✅ Found ${logs.length} sent emails:`);
  logs.forEach((log) => {
    console.log(`   - To: ${log.email_address}`);
    console.log(`     Subject: ${log.subject}`);
    console.log(`     Sent: ${new Date(log.sent_at).toLocaleString()}\n`);
  });

  console.log("\n\n📧 Email System Test Complete!");
  console.log("\nNext steps:");
  console.log("1. Set up cron job to run process-email-queue every minute");
  console.log("2. Monitor email_logs table for sent emails");
  console.log(
    "3. Check your inbox (AgentMail sends to onboarding@buildaba.com)",
  );
}

testEmailSystem().catch(console.error);
