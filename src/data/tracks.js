// Re-export from tracksData for backward compatibility
// This file is now a thin wrapper around the validated data

import {
  tracksData,
  getTrackBySlug,
  getTrackByCode,
  getNonClinicalTracks,
  getClinicalTracks,
} from "./tracksData";

export const tracks = tracksData.map((track) => ({
  id: track.id,
  name: track.trackName,
  slug: track.trackSlug,
  code: track.trackCode,
  isClinical: track.isClinical,
  description: track.shortDescription,
  heroDescription: track.heroDescription,
  iconEmoji: track.iconEmoji,
  revenueRangeDisplay: track.revenueRangeDisplay,
  timeToRevenue: track.timeToRevenue,
  setupComplexityLabel: track.setupComplexityLabel,
  overallFitScore: track.overallFitScore,
  // Scoring metrics
  marketDemandScore: track.marketDemandScore,
  painIntensityScore: track.painIntensityScore,
  launchReadinessScore: track.launchReadinessScore,
  marketTimingScore: track.marketTimingScore,
  // Business metrics (keeping old names for compatibility)
  revenueMin: track.revenueRangeMin,
  revenueMax: track.revenueRangeMax,
  setupComplexity: track.setupComplexity,
  clientAcquisition: null, // Not a score in old format
  complianceRisk: null, // Not a score in old format
}));

// Export helper functions
export {
  getTrackBySlug,
  getTrackByCode,
  getNonClinicalTracks,
  getClinicalTracks,
};
