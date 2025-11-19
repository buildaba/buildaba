import { Link } from "react-router-dom";
import { useState } from "react";
import { tracks } from "../data/tracks";
import SEO from "../components/SEO";

export default function TracksPage() {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("demand");

  const filteredTracks = tracks.filter((track) => {
    if (filter === "clinical") return track.isClinical;
    if (filter === "nonclinical") return !track.isClinical;
    return true;
  });

  const sortedTracks = [...filteredTracks].sort((a, b) => {
    if (sortBy === "demand") return b.marketDemandScore - a.marketDemandScore;
    if (sortBy === "revenue") return b.revenueMax - a.revenueMax;
    if (sortBy === "speed")
      return b.launchReadinessScore - a.launchReadinessScore;
    if (sortBy === "fit") return b.overallFitScore - a.overallFitScore;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Revenue Tracks
          </h1>
          <p className="text-gray-600">
            Explore all 6 BCBA business models with validated market
            intelligence
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === "all"
                    ? "bg-accent text-gray-900"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                All Tracks
              </button>
              <button
                onClick={() => setFilter("nonclinical")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === "nonclinical"
                    ? "bg-accent text-gray-900"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                Non-Clinical
              </button>
              <button
                onClick={() => setFilter("clinical")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === "clinical"
                    ? "bg-accent text-gray-900"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                Clinical
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm font-medium">
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="demand">Market Demand</option>
                <option value="fit">Overall Fit Score</option>
                <option value="revenue">Revenue Potential</option>
                <option value="speed">Launch Speed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedTracks.map((track) => (
            <Link
              key={track.id}
              to={`/tracks/${track.slug}`}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">{track.iconEmoji}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {track.name}
                  </h3>
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      track.isClinical
                        ? "bg-amber-100 text-amber-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {track.isClinical ? "Clinical" : "Non-Clinical"}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {track.description}
              </p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Overall Fit</span>
                  <span className="font-semibold text-gray-900">
                    {track.overallFitScore}/100
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Market Demand</span>
                  <span className="font-medium text-gray-900">
                    {track.marketDemandScore}/100
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Revenue Range</span>
                  <span className="font-medium text-gray-900">
                    {track.revenueRangeDisplay}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time to Revenue</span>
                  <span className="font-medium text-gray-900">
                    {track.timeToRevenue}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <span className="text-accent text-sm font-medium">
                  View Full Analysis →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
