import { ArrowRight } from "lucide-react";

export default function WhyNowSection({ track }) {
  // Generate track-specific timing narrative based on market timing score
  const getTimingContent = () => {
    if (track.isClinical) {
      return {
        headline: "The perfect storm for clinical BCBA services",
        points: [
          "Autism diagnosis rates continue climbing—CDC reports 1 in 36 children now on spectrum",
          "Insurance mandate expansion in 45+ states drives unprecedented demand for clinical services",
          "BCBA shortage persists with 6-12 month therapy waitlists in most markets",
          "Post-pandemic acceptance of virtual services opened new geographic markets",
          "Families prioritizing early intervention spending despite economic uncertainty",
        ],
      };
    } else {
      return {
        headline: "Market timing favors non-clinical BCBA entrepreneurs",
        points: [
          "BCBA burnout wave—65% report high stress, creating demand for alternative revenue models",
          "Parents desperate for support beyond therapy—waitlists stretch 6-12 months",
          "Virtual service acceptance eliminates geographic barriers and reduces overhead",
          "Rising insurance complexities push BCBAs toward direct-pay business models",
          "Corporate training budgets recovering as schools invest in behavior support",
        ],
      };
    }
  };

  const content = getTimingContent();

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Why Now?</h2>
      </div>

      <div
        className="bg-white rounded-xl p-8 transition-all duration-200"
        style={{
          boxShadow:
            "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
        }}
      >
        <p className="text-lg text-gray-900 font-medium mb-6 leading-relaxed">
          {content.headline}
        </p>

        <ul className="space-y-4 mb-6">
          {content.points.map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-sm font-semibold mt-0.5">
                ✓
              </span>
              <span className="text-gray-700 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        <button className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors group">
          <span>See why this opportunity matters now</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
