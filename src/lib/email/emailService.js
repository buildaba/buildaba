// Email Service for Build ABA
// Handles campaign enrollment, email queue management, and sending via Edge Functions

import { supabase } from "../supabase";
import { renderEmail } from "./templates";
import { logger } from "../../utils/logger";

/**
 * Send email via Supabase Edge Function (secure, server-side only)
 */
async function sendEmailViaEdgeFunction({ to, subject, html, queueId }) {
  try {
    const { data, error } = await supabase.functions.invoke("send-email", {
      body: {
        queueId,
        to,
        subject,
        body: html,
      },
    });

    if (error) {
      logger.error("Edge Function error:", error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return data.messageId || "sent";
  } catch (error) {
    logger.error("Failed to send email via Edge Function:", error);
    throw error;
  }
}

/**
 * Enroll user in email campaign
 */
export async function enrollUserInCampaign(userId, campaignId, metadata = {}) {
  try {
    // Check if already enrolled
    const { data: existing } = await supabase
      .from("email_enrollments")
      .select("id, status")
      .eq("user_id", userId)
      .eq("campaign_id", campaignId)
      .single();

    if (existing && existing.status === "active") {
      logger.log("User already enrolled in campaign:", campaignId);
      return existing.id;
    }

    // Create or reactivate enrollment
    const { data: enrollment, error: enrollError } = await supabase
      .from("email_enrollments")
      .upsert(
        {
          user_id: userId,
          campaign_id: campaignId,
          status: "active",
          enrolled_at: new Date().toISOString(),
          metadata,
        },
        {
          onConflict: "user_id,campaign_id",
        },
      )
      .select()
      .single();

    if (enrollError) {
      logger.error("Error enrolling user:", enrollError);
      throw enrollError;
    }

    // Get campaign sequences
    const { data: sequences, error: seqError } = await supabase
      .from("email_sequences")
      .select("*")
      .eq("campaign_id", campaignId)
      .eq("status", "active")
      .order("sequence_order");

    if (seqError) {
      logger.error("Error fetching sequences:", seqError);
      throw seqError;
    }

    // Queue all emails in the sequence
    const queuePromises = sequences.map((sequence) => {
      const scheduledFor = new Date();
      scheduledFor.setHours(scheduledFor.getHours() + sequence.delay_hours);

      return supabase.from("email_queue").insert({
        enrollment_id: enrollment.id,
        sequence_id: sequence.id,
        user_id: userId,
        scheduled_for: scheduledFor.toISOString(),
        status: "pending",
      });
    });

    await Promise.all(queuePromises);

    logger.log(`User ${userId} enrolled in campaign ${campaignId}`);
    return enrollment.id;
  } catch (error) {
    logger.error("Failed to enroll user in campaign:", error);
    throw error;
  }
}

/**
 * Process pending emails (call this periodically or on-demand)
 */
export async function processPendingEmails() {
  try {
    // Get pending emails scheduled for now or earlier
    const { data: pendingEmails, error: fetchError } = await supabase
      .from("email_queue")
      .select(
        `
        *,
        sequence:email_sequences(*),
        enrollment:email_enrollments(
          user:profiles(*),
          campaign:email_campaigns(*)
        )
      `,
      )
      .eq("status", "pending")
      .lte("scheduled_for", new Date().toISOString())
      .limit(10); // Process 10 at a time

    if (fetchError) {
      logger.error("Error fetching pending emails:", fetchError);
      return;
    }

    if (!pendingEmails || pendingEmails.length === 0) {
      logger.log("No pending emails to process");
      return;
    }

    logger.log(`Processing ${pendingEmails.length} pending emails`);

    // Send each email via Edge Function
    for (const queueItem of pendingEmails) {
      try {
        const user = queueItem.enrollment?.user;
        const sequence = queueItem.sequence;

        if (!user || !sequence) {
          logger.error(
            "Missing user or sequence data for queue item:",
            queueItem.id,
          );
          continue;
        }

        // Get user data for personalization
        const { data: trackScores } = await supabase
          .from("track_scores")
          .select("top_track")
          .eq("user_id", user.id)
          .single();

        const { data: quizResponses } = await supabase
          .from("quiz_responses")
          .select("state")
          .eq("user_id", user.id)
          .single();

        const userData = {
          firstName: user.full_name?.split(" ")[0] || "there",
          topTrack: trackScores?.top_track || "SUP",
          state: quizResponses?.state || "CA",
          email: user.email,
        };

        // Render email template
        const { subject, body } = renderEmail(sequence.body_template, userData);

        // Add unsubscribe link
        const { data: preferences } = await supabase
          .from("email_preferences")
          .select("unsubscribe_token")
          .eq("user_id", user.id)
          .single();

        const unsubscribeLink = `https://buildaba.com/unsubscribe?token=${preferences?.unsubscribe_token || ""}`;
        const finalBody = body.replace(
          /\{\{unsubscribe_link\}\}/g,
          unsubscribeLink,
        );

        // Send via Edge Function (secure, server-side)
        const messageId = await sendEmailViaEdgeFunction({
          to: user.email,
          subject,
          html: finalBody,
          queueId: queueItem.id,
        });

        logger.log(
          `Email sent successfully: ${queueItem.id} - Message ID: ${messageId}`,
        );
      } catch (emailError) {
        logger.error(`Failed to send email ${queueItem.id}:`, emailError);
        // Edge Function handles queue status updates and retries
      }
    }

    logger.log("Email processing complete");
  } catch (error) {
    logger.error("Error in processPendingEmails:", error);
  }
}

/**
 * Enroll user in onboarding sequence after signup
 */
export async function enrollInOnboarding(userId) {
  try {
    // Create email preferences if not exists
    await supabase
      .from("email_preferences")
      .insert({
        user_id: userId,
      })
      .onConflict("user_id")
      .ignore();

    // Get the onboarding campaign ID
    const { data: campaign } = await supabase
      .from("email_campaigns")
      .select("id")
      .eq("name", "7-Day Onboarding")
      .single();

    if (!campaign) {
      logger.error("Onboarding campaign not found");
      return;
    }

    // Enroll user
    await enrollUserInCampaign(userId, campaign.id);

    logger.log(`User ${userId} enrolled in onboarding`);
  } catch (error) {
    logger.error("Failed to enroll in onboarding:", error);
  }
}

/**
 * Enroll user in premium conversion sequence
 */
export async function enrollInPremiumConversion(userId, featureName) {
  try {
    const { data: campaign } = await supabase
      .from("email_campaigns")
      .select("id")
      .eq("name", "Premium Feature Click")
      .single();

    if (!campaign) {
      logger.error("Premium conversion campaign not found");
      return;
    }

    await enrollUserInCampaign(userId, campaign.id, {
      feature_clicked: featureName,
      clicked_at: new Date().toISOString(),
    });

    logger.log(`User ${userId} enrolled in premium conversion`);
  } catch (error) {
    logger.error("Failed to enroll in premium conversion:", error);
  }
}
