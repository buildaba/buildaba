import { ArrowRight } from "lucide-react";

export default function MarketGapSection({ track }) {
  const getMarketGap = () => {
    if (track.trackCode === "PC") {
      return {
        headline: "The parent coaching gap: massive demand, minimal supply",
        description:
          "Families wait 6-12 months for therapy, but need help TODAY with daily challenging behaviors. Parent coaching fills this critical gap—teaching evidence-based strategies without clinical red tape.",
        gapMetrics: [
          { label: "Families on therapy waitlists", value: "500K+" },
          { label: "BCBAs offering parent coaching", value: "<5%" },
          { label: "Average wait time reduction", value: "Immediate" },
        ],
        opportunity:
          'Most BCBAs overlook parent coaching, seeing it as "less valuable" than therapy. This creates a massive blue ocean for BCBAs who understand the market need and position themselves strategically.',
      };
    } else if (track.trackCode === "EDU") {
      return {
        headline:
          "The educator training gap: schools have budgets but lack qualified ABA trainers",
        description:
          "School districts receive federal IDEA funding for professional development, but struggle to find BCBAs who understand educational systems and can deliver practical classroom strategies.",
        gapMetrics: [
          { label: "Special ed teachers needing training", value: "1.2M+" },
          { label: "BCBAs marketing to schools", value: "<10%" },
          { label: "Average district PD budget", value: "$50-200K" },
        ],
        opportunity:
          'Most BCBAs focus on clinical services, leaving school consulting underserved. Districts will pay premium rates for qualified BCBAs who speak "education" and deliver practical, sustainable solutions.',
      };
    } else if (track.trackCode === "OBM") {
      return {
        headline:
          "The clinic operations gap: owners struggle with profit margins and scaling",
        description:
          "ABA clinic owners face complex operational challenges—billing inefficiencies, staff turnover, thin margins—but lack access to OBM consultants who understand the clinical realities.",
        gapMetrics: [
          { label: "ABA clinics in operation", value: "4,200+" },
          { label: "Clinics with OBM consultants", value: "<15%" },
          { label: "Average profit margin increase", value: "+8-12%" },
        ],
        opportunity:
          "Clinic owners desperately need operational help but most OBM BCBAs stay in-house. Consultants who package expertise into retainer models create sustainable 6-figure businesses.",
      };
    } else {
      return {
        headline: `The ${track.name.toLowerCase()} market gap`,
        description: `Strong demand exists for ${track.name.toLowerCase()}, but supply remains limited due to most BCBAs focusing on traditional clinical pathways.`,
        gapMetrics: [
          {
            label: "Market demand score",
            value: `${track.marketDemandScore}/100`,
          },
          { label: "Competition level", value: "Low-Moderate" },
          { label: "Revenue potential", value: track.revenueRangeDisplay },
        ],
        opportunity:
          "Early movers in this track can establish authority and capture market share before competition intensifies.",
      };
    }
  };

  const content = getMarketGap();

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          The Market Gap
        </h2>
      </div>

      <div
        className="bg-white rounded-xl p-8 transition-all duration-200"
        style={{
          boxShadow:
            "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
        }}
      >
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {content.headline}
        </h3>

        <p className="text-gray-700 leading-relaxed mb-6">
          {content.description}
        </p>

        {/* Gap Metrics */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {content.gapMetrics.map((metric, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-600">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
          <p className="text-gray-800 leading-relaxed">
            <span className="font-semibold text-gray-900">
              The Opportunity:
            </span>{" "}
            {content.opportunity}
          </p>
        </div>

        <button className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors group">
          <span>Understand the market opportunity</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
