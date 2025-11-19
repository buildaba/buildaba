// Manually seed email campaigns and sequences
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedCampaigns() {
  console.log("🌱 Seeding email campaigns and sequences...\n");

  // Step 1: Insert campaigns
  console.log("Step 1: Inserting campaigns...");

  const campaigns = [
    {
      name: "7-Day Onboarding",
      description:
        "Post-signup onboarding sequence to activate new users and drive conversion",
      trigger_type: "signup",
      status: "active",
    },
    {
      name: "Premium Feature Click",
      description:
        "Conversion sequence triggered when free users click locked premium features",
      trigger_type: "premium_click",
      status: "active",
    },
    {
      name: "Re-engagement",
      description: "7+ day inactive user re-engagement campaign",
      trigger_type: "inactivity",
      status: "paused",
    },
  ];

  for (const campaign of campaigns) {
    const { data, error } = await supabase
      .from("email_campaigns")
      .upsert(campaign, { onConflict: "name" })
      .select();

    if (error) {
      console.error(`❌ Error inserting ${campaign.name}:`, error);
    } else {
      console.log(`✅ Inserted: ${campaign.name}`);
    }
  }

  // Step 2: Get campaign IDs
  console.log("\nStep 2: Getting campaign IDs...");
  const { data: allCampaigns, error: fetchError } = await supabase
    .from("email_campaigns")
    .select("id, name");

  if (fetchError) {
    console.error("❌ Error fetching campaigns:", fetchError);
    return;
  }

  const onboardingId = allCampaigns.find(
    (c) => c.name === "7-Day Onboarding",
  )?.id;
  const premiumId = allCampaigns.find(
    (c) => c.name === "Premium Feature Click",
  )?.id;

  console.log(`✅ Onboarding campaign ID: ${onboardingId}`);
  console.log(`✅ Premium campaign ID: ${premiumId}`);

  // Step 3: Insert onboarding sequences
  console.log("\nStep 3: Inserting onboarding sequences...");

  const onboardingSequences = [
    {
      campaign_id: onboardingId,
      sequence_order: 1,
      delay_hours: 0,
      subject_template: "Your {{practice_model}} blueprint is ready 🎯",
      body_template: "ONBOARDING_DAY_0",
      personalization_fields: ["first_name", "practice_model", "state"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 2,
      delay_hours: 24,
      subject_template: "Most BCBAs skip this step (don't make that mistake)",
      body_template: "ONBOARDING_DAY_1",
      personalization_fields: ["first_name", "state"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 3,
      delay_hours: 48,
      subject_template: "Set these up NOW (before client #1)",
      body_template: "ONBOARDING_DAY_2",
      personalization_fields: ["first_name"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 4,
      delay_hours: 72,
      subject_template: "The {{practice_model}} revenue playbook",
      body_template: "ONBOARDING_DAY_3",
      personalization_fields: ["first_name", "practice_model"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 5,
      delay_hours: 96,
      subject_template: "Real BCBA case study: $120K in 6 months",
      body_template: "ONBOARDING_DAY_4",
      personalization_fields: ["first_name"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 6,
      delay_hours: 120,
      subject_template: "You're missing out on these premium tools",
      body_template: "ONBOARDING_DAY_5",
      personalization_fields: ["first_name"],
      status: "active",
    },
    {
      campaign_id: onboardingId,
      sequence_order: 7,
      delay_hours: 144,
      subject_template: "Last call: Unlock your full practice toolkit",
      body_template: "ONBOARDING_DAY_6",
      personalization_fields: ["first_name"],
      status: "active",
    },
  ];

  for (const seq of onboardingSequences) {
    const { error } = await supabase
      .from("email_sequences")
      .upsert(seq, { onConflict: "campaign_id,sequence_order" });

    if (error) {
      console.error(
        `❌ Error inserting sequence ${seq.sequence_order}:`,
        error,
      );
    } else {
      console.log(
        `✅ Inserted: Day ${seq.sequence_order - 1} (${seq.delay_hours}h delay)`,
      );
    }
  }

  // Step 4: Insert premium click sequences
  console.log("\nStep 4: Inserting premium feature click sequences...");

  const premiumSequences = [
    {
      campaign_id: premiumId,
      sequence_order: 1,
      delay_hours: 0,
      subject_template: "Unlock {{feature_name}} + 50+ premium tools",
      body_template: "PREMIUM_CLICK_0",
      personalization_fields: ["first_name", "feature_name"],
      status: "active",
    },
    {
      campaign_id: premiumId,
      sequence_order: 2,
      delay_hours: 48,
      subject_template: "See what Premium members get (vs. Free)",
      body_template: "PREMIUM_CLICK_1",
      personalization_fields: ["first_name"],
      status: "active",
    },
    {
      campaign_id: premiumId,
      sequence_order: 3,
      delay_hours: 96,
      subject_template: "Limited time: Premium access for early adopters",
      body_template: "PREMIUM_CLICK_2",
      personalization_fields: ["first_name"],
      status: "active",
    },
  ];

  for (const seq of premiumSequences) {
    const { error } = await supabase
      .from("email_sequences")
      .upsert(seq, { onConflict: "campaign_id,sequence_order" });

    if (error) {
      console.error(
        `❌ Error inserting premium sequence ${seq.sequence_order}:`,
        error,
      );
    } else {
      console.log(
        `✅ Inserted: Premium email ${seq.sequence_order} (${seq.delay_hours}h delay)`,
      );
    }
  }

  console.log("\n✅ Seeding complete!");
  console.log("\nRun `node test-email-system.js` to verify.");
}

seedCampaigns().catch(console.error);
