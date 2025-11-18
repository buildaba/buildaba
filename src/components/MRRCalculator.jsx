import { useState, useEffect } from "react";
import { DollarSign, TrendingUp, Lock, Clock } from "lucide-react";
import { tracksData } from "../data/tracksData";

const HOURLY_RATES = {
  beginner: { min: 75, max: 95, label: "New BCBA (0-2 years)" },
  intermediate: { min: 95, max: 120, label: "Experienced (3-5 years)" },
  advanced: { min: 120, max: 150, label: "Senior (6+ years)" },
};

export default function MRRCalculator({
  defaultTrackSlug = null,
  defaultHours = 20,
  onUpgradeClick = () => {},
  userTier = "free",
}) {
  const [selectedTrack, setSelectedTrack] = useState(
    defaultTrackSlug || tracksData[0].trackSlug,
  );
  const [hoursPerWeek, setHoursPerWeek] = useState(defaultHours);
  const [experienceLevel, setExperienceLevel] = useState("intermediate");

  useEffect(() => {
    if (defaultTrackSlug && defaultTrackSlug !== selectedTrack) {
      setSelectedTrack(defaultTrackSlug);
    }
  }, [defaultTrackSlug]);

  useEffect(() => {
    if (defaultHours && defaultHours !== hoursPerWeek) {
      setHoursPerWeek(defaultHours);
    }
  }, [defaultHours]);

  const track = tracksData.find((t) => t.trackSlug === selectedTrack);
  const billableHoursPerMonth = hoursPerWeek * 4.33;

  const getTrackBasedRates = () => {
    if (!track) return HOURLY_RATES[experienceLevel];

    const annualMin = track.revenueRangeMin;
    const annualMax = track.revenueRangeMax;
    const monthlyMin = annualMin / 12;
    const monthlyMax = annualMax / 12;

    const baseMinRate = monthlyMin / (20 * 4.33);
    const baseMaxRate = monthlyMax / (20 * 4.33);

    const experienceMultipliers = {
      beginner: { min: 0.85, max: 0.9 },
      intermediate: { min: 0.95, max: 1.05 },
      advanced: { min: 1.15, max: 1.25 },
    };

    const multiplier = experienceMultipliers[experienceLevel];

    return {
      min: Math.round(baseMinRate * multiplier.min),
      max: Math.round(baseMaxRate * multiplier.max),
      label: HOURLY_RATES[experienceLevel].label,
    };
  };

  const rates = getTrackBasedRates();
  const mrrMin = Math.round(billableHoursPerMonth * rates.min);
  const mrrMax = Math.round(billableHoursPerMonth * rates.max);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl shadow-sm p-6 hover:border-green-300 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Revenue Potential Calculator
            </h2>
            <p className="text-sm text-gray-600">
              Estimate your monthly recurring revenue
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded flex-shrink-0">
          STANDARD
        </span>
      </div>

      <div className="space-y-6">
        {/* Track Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Revenue Track
          </label>
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition"
          >
            {tracksData.map((track) => (
              <option key={track.trackSlug} value={track.trackSlug}>
                {track.iconEmoji} {track.trackName}
              </option>
            ))}
          </select>
        </div>

        {/* Hours Per Week Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-700">
              Billable Hours Per Week
            </label>
            <span className="text-sm font-bold text-gray-900">
              {hoursPerWeek} hrs
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="40"
            step="5"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5 hrs</span>
            <span>40 hrs</span>
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Experience Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(HOURLY_RATES).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setExperienceLevel(key)}
                className={`px-3 py-2 text-sm font-medium rounded-lg border transition ${
                  experienceLevel === key
                    ? "bg-accent border-accent text-gray-900"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {key === "beginner"
                  ? "New"
                  : key === "intermediate"
                    ? "Mid"
                    : "Senior"}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {rates.label} • {formatCurrency(rates.min)}-
            {formatCurrency(rates.max)}/hr
          </p>
        </div>

        {/* MRR Display */}
        <div className="bg-green-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-gray-900">
              Estimated Monthly Revenue
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {formatCurrency(mrrMin)} - {formatCurrency(mrrMax)}
          </div>
          <p className="text-sm text-gray-600">
            Based on {Math.round(billableHoursPerMonth)} billable hours/month ×{" "}
            {formatCurrency(rates.min)}-{formatCurrency(rates.max)}/hr
          </p>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Clock className="w-4 h-4" />
              <span>
                Annual projection:{" "}
                <span className="font-bold">
                  {formatCurrency(mrrMin * 12)} - {formatCurrency(mrrMax * 12)}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
