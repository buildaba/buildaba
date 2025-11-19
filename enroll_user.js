// Quick script to manually enroll user in onboarding campaign
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function enrollUser() {
  // First check if user exists in profiles
  let profile;
  const { data: existingProfile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name")
    .eq("email", "ryandeniswalker@gmail.com")
    .maybeSingle();

  if (existingProfile) {
    profile = existingProfile;
    console.log("Found existing user:", profile);
  } else {
    // User doesn't exist, let's check all users to find the right one
    const { data: allProfiles } = await supabase
      .from("profiles")
      .select("id, email, full_name");

    console.log("All profiles in database:");
    allProfiles.forEach((p) => console.log(`  - ${p.email} (${p.id})`));

    console.error("\nUser ryandeniswalker@gmail.com not found!");
    console.error(
      "Please sign up first at the app, then run this script again.",
    );
    return;
  }

  console.log("Found user:", profile);

  // Get the onboarding campaign ID
  const { data: campaign, error: campaignError } = await supabase
    .from("email_campaigns")
    .select("id, name")
    .eq("name", "7-Day Onboarding")
    .single();

  if (campaignError) {
    console.error("Error finding campaign:", campaignError);
    return;
  }

  console.log("Found campaign:", campaign);

  // Enroll user in campaign using the helper function
  const { data: enrollmentId, error: enrollError } = await supabase.rpc(
    "enroll_user_in_campaign",
    {
      p_user_id: profile.id,
      p_campaign_id: campaign.id,
      p_metadata: {},
    },
  );

  if (enrollError) {
    console.error("Error enrolling user:", enrollError);
    return;
  }

  console.log("✅ User enrolled successfully! Enrollment ID:", enrollmentId);

  // Check the email queue
  const { data: queuedEmails, error: queueError } = await supabase
    .from("email_queue")
    .select("id, status, scheduled_for, sequence_id")
    .eq("user_id", profile.id)
    .order("scheduled_for");

  if (queueError) {
    console.error("Error checking queue:", queueError);
    return;
  }

  console.log(`\n📬 ${queuedEmails.length} emails queued:`);
  queuedEmails.forEach((email, i) => {
    console.log(
      `  ${i + 1}. Status: ${email.status}, Scheduled: ${email.scheduled_for}`,
    );
  });
}

enrollUser().catch(console.error);
