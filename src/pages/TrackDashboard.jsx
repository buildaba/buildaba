import { useParams, Link } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { tracks } from "../data/tracks";
import {
  getWidgetsByTrackCode,
  getCoreWidgets,
  getBusinessFitWidgets,
  getDeepDiveWidgets,
} from "../data/widgetsData";
import ScoreWidget from "../components/ScoreWidget";
import BusinessFitCard from "../components/BusinessFitCard";
import SignupModal from "../components/SignupModal";
import UpgradeModal from "../components/UpgradeModal";
import MarketSignalsGrid from "../components/MarketSignalsGrid";
import ShapeOfTrackWidget from "../components/ShapeOfTrackWidget";
import BuildingPromptsWidget from "../components/BuildingPromptsWidget";
import CategorizationWidget from "../components/CategorizationWidget";
import CommunitySignalsWidget from "../components/CommunitySignalsWidget";
import FrameworkFitGrid from "../components/FrameworkFitGrid";
import OfferSection from "../components/OfferSection";
import WhyNowSection from "../components/WhyNowSection";
import ProofSignalsSection from "../components/ProofSignalsSection";
import MarketGapSection from "../components/MarketGapSection";
import ExecutionPlanSection from "../components/ExecutionPlanSection";
import SEO from "../components/SEO";

export default function TrackDashboard() {
  const { trackSlug } = useParams();
  const { user, userTier, authLoading } = useAuth();
  const track = tracks.find((t) => t.slug === trackSlug);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState(null);

  // Parent Coaching is free tier (requires signup), others are premium tier
  const isFreeTrack = trackSlug === "parent-coaching";

  const coreWidgets = useMemo(
    () => (track ? getCoreWidgets(track.code) : []),
    [track?.code],
  );
  const businessFitWidgets = useMemo(
    () => (track ? getBusinessFitWidgets(track.code) : []),
    [track?.code],
  );
  const deepDiveWidgets = useMemo(
    () => (track ? getDeepDiveWidgets(track.code) : []),
    [track?.code],
  );

  if (!track) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Track not found
          </h1>
          <Link to="/tracks" className="text-accent hover:underline">
            Back to all tracks
          </Link>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Require signup for all tracks
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-md mx-4 text-center shadow-sm">
          <span className="text-4xl mb-4 block">{track.iconEmoji}</span>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            {track.name}
          </h1>
          <p className="text-gray-600 mb-6">
            {isFreeTrack
              ? "Sign up free to explore this practice model, including revenue projections, market analysis, and implementation roadmaps."
              : "Join the 90-Day Launch Program to access this practice model dashboard with detailed revenue projections, market analysis, and implementation roadmaps."}
          </p>
          {isFreeTrack ? (
            <button
              onClick={() => setShowSignupModal(true)}
              className="w-full bg-accent text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition mb-3"
            >
              Sign Up to View Dashboard
            </button>
          ) : (
            <Link
              to="/pricing"
              className="block w-full bg-accent text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition mb-3"
            >
              Join 90-Day Program
            </Link>
          )}
          <Link to="/" className="text-sm text-gray-500 hover:underline">
            ← Back to homepage
          </Link>
        </div>
        <SignupModal
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
          featureName={`${track.name} Dashboard`}
        />
      </div>
    );
  }

  // Require premium for non-free tracks
  if (!isFreeTrack && userTier === "free") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-md mx-4 text-center shadow-sm">
          <span className="text-4xl mb-4 block">{track.iconEmoji}</span>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            {track.name}
          </h1>
          <p className="text-gray-600 mb-6">
            Join the 90-Day Launch Program to unlock this practice model dashboard with
            detailed revenue projections, market analysis, and implementation
            roadmaps.
          </p>
          <Link
            to="/pricing"
            className="block w-full bg-accent text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition mb-3"
          >
            Join 90-Day Program
          </Link>
          <Link to="/" className="text-sm text-gray-500 hover:underline">
            ← Back to homepage
          </Link>
        </div>
      </div>
    );
  }

  const handleWidgetClick = (widget) => {
    if (widget.accessLevel === "free") {
      return;
    }

    if (!user) {
      setSelectedWidget(widget);
      setShowSignupModal(true);
      return;
    }

    if (
      (widget.accessLevel === "premium" || widget.accessLevel === "preview") &&
      userTier === "free"
    ) {
      setSelectedWidget(widget);
      setShowUpgradeModal(true);
      return;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-blue-600";
    if (score >= 60) return "text-yellow-600";
    return "text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/tracks"
            className="text-accent hover:text-accent-dark mb-4 inline-block"
          >
            ← Back to all tracks
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{track.iconEmoji}</span>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    {track.name}
                  </h1>
                  <span
                    className={`inline-block mt-1 px-3 py-1 rounded text-sm font-medium ${
                      track.isClinical
                        ? "bg-amber-100 text-amber-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {track.isClinical ? "Clinical Track" : "Non-Clinical Track"}
                  </span>
                </div>
              </div>
              <p className="text-lg text-gray-700 mt-3">
                {track.heroDescription}
              </p>
            </div>
          </div>

          {track.isClinical && (
            <div className="mt-6 bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-lg">
              <h3 className="font-semibold mb-1">⚠️ Compliance Warning</h3>
              <p className="text-sm">
                This track involves clinical services and requires strict
                adherence to BACB Ethics Code, HIPAA regulations, and state
                licensing requirements.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Signals Grid */}
        <div className="mb-8">
          <MarketSignalsGrid track={track} />
        </div>

        {/* Business Fit - 3 Cards Across */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-lg">👥</span>
            <h2 className="text-xl font-bold text-gray-900">BUSINESS FIT</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {businessFitWidgets.slice(0, 3).map((widget) => (
              <div
                key={widget.widgetID}
                className="bg-white rounded-xl p-6 transition-all duration-200"
                style={{
                  boxShadow:
                    "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
                }}
              >
                <h3 className="font-semibold text-gray-900 mb-2">
                  {widget.widgetName}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {widget.scoreLabel}
                </p>
                {widget.widgetID === "rev-potential" && (
                  <div className="text-3xl font-bold text-gray-900">
                    {track.revenueRangeMax >= 200000
                      ? "$$$"
                      : track.revenueRangeMax >= 100000
                        ? "$$"
                        : "$"}
                  </div>
                )}
                {widget.widgetID === "setup-complexity" &&
                  widget.score !== null && (
                    <div className="text-3xl font-bold text-gray-900">
                      {widget.score}/10
                    </div>
                  )}
                {widget.widgetID === "client-acquisition" &&
                  widget.score !== null && (
                    <div className="text-3xl font-bold text-gray-900">
                      {widget.score}/10
                    </div>
                  )}
              </div>
            ))}
          </div>
        </section>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column (2/3) */}
          <div className="lg:col-span-2 space-y-12">
            {/* Framework Fit */}
            <FrameworkFitGrid />

            {/* Offer Section */}
            <OfferSection track={track} />

            {/* Why Now Section */}
            <WhyNowSection track={track} />

            {/* Proof & Signals Section */}
            <ProofSignalsSection track={track} />

            {/* Market Gap Section */}
            <MarketGapSection track={track} />

            {/* Execution Plan Section */}
            <ExecutionPlanSection track={track} />

            {/* Deep-Dive Analysis */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Deep-Dive Analysis
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {deepDiveWidgets.map((widget) => (
                  <div
                    key={widget.widgetID}
                    onClick={() => handleWidgetClick(widget)}
                    className="bg-white rounded-xl p-5 hover:shadow-md transition-all duration-200 cursor-pointer"
                    style={{
                      boxShadow:
                        "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{widget.iconEmoji}</span>
                      <h3 className="text-base font-semibold text-gray-900">
                        {widget.widgetName}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {widget.shortSummary}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-accent text-sm font-medium">
                        {widget.ctaText} →
                      </span>
                      {widget.accessLevel === "premium" && (
                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                          Premium
                        </span>
                      )}
                      {widget.accessLevel === "preview" && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                          Preview
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - Right Column (1/3) */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* The Shape of Every Track - Context Widget */}
              <ShapeOfTrackWidget />

              {/* Start Building Widget */}
              <BuildingPromptsWidget />

              {/* Categorization */}
              <CategorizationWidget track={track} />

              {/* Community Signals */}
              <CommunitySignalsWidget />

              {/* Conversion CTA */}
              <div
                className="bg-[#f8d481] text-gray-900 rounded-xl p-6 transition-all duration-200"
                style={{
                  boxShadow:
                    "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
                }}
              >
                <h3 className="text-lg font-bold mb-2">Ready to Launch?</h3>
                <p className="text-sm mb-4">
                  Get full access to all analyses, templates, and 90-day roadmap
                </p>
                <a
                  href="https://skool.com/buildaba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gray-900 text-white text-center font-semibold py-3 rounded-lg hover:bg-gray-800 transition"
                >
                  Join Build ABA
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => {
          setShowSignupModal(false);
          setSelectedWidget(null);
        }}
      />

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => {
          setShowUpgradeModal(false);
          setSelectedWidget(null);
        }}
      />
    </div>
  );
}
