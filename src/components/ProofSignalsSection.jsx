import { ArrowRight } from "lucide-react";

export default function ProofSignalsSection({ track }) {
  const getProofContent = () => {
    const baseContent = {
      headline: `Demand for ${track.name.toLowerCase()} is validated by real market signals`,
      signals: [],
    };

    // Track-specific proof signals
    if (track.trackCode === "PC") {
      baseContent.signals = [
        "Reddit r/Parenting and autism communities show 2.6M+ parents actively seeking behavior strategies",
        "Facebook parent coaching groups generate 1,000+ daily posts about challenging behaviors",
        'Google Trends shows 340% increase in "parent coaching" searches since 2020',
        '"ABA parent training" YouTube videos exceed 14M cumulative views with high engagement',
        "Parent coaching BCBAs report 85%+ conversion rates from consultation to paid packages",
      ];
    } else if (track.trackCode === "EDU") {
      baseContent.signals = [
        "School districts face unprecedented behavior challenges—teacher burnout at all-time highs",
        "1.2M special education teachers need evidence-based classroom management training",
        "Federal IDEA funding prioritizes professional development in behavior intervention",
        "School consulting BCBAs report $80-120K annual revenue from 5-7 district contracts",
        'LinkedIn shows 15K+ active job postings for "behavior consultant" in education sector',
      ];
    } else if (track.trackCode === "OBM") {
      baseContent.signals = [
        "ABA clinic profit margins average 8-12%—far below industry potential of 20-25%",
        "4,200+ ABA clinic owners actively seeking operational efficiency solutions",
        "Private equity investment in ABA clinics creates demand for OBM optimization",
        "OBM consultants report $150-200/hour rates with 6+ month client retainers",
        "Facebook clinic owner groups show daily discussions about staffing and billing challenges",
      ];
    } else {
      baseContent.signals = [
        `High demand validated by market research and BCBA community engagement`,
        `Multiple revenue streams proven by established practitioners in this track`,
        `Strong community signals across Reddit, Facebook, and professional networks`,
        `Growing market with favorable timing for new entrants`,
        `Low competition relative to market size creates opportunity for differentiation`,
      ];
    }

    return baseContent;
  };

  const content = getProofContent();

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Proof & Signals
        </h2>
      </div>

      <div
        className="bg-white rounded-xl p-8 transition-all duration-200"
        style={{
          boxShadow:
            "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
        }}
      >
        <p className="text-gray-900 font-medium mb-6 leading-relaxed">
          {content.headline}
        </p>

        <ul className="space-y-4 mb-6">
          {content.signals.map((signal, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-blue-600 text-xl flex-shrink-0 mt-0.5">
                •
              </span>
              <span className="text-gray-700 leading-relaxed">{signal}</span>
            </li>
          ))}
        </ul>

        <button className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors group">
          <span>Explore proof & signals</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
