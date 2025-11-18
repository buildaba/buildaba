import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function OfferSection({ track }) {
  // Track-specific offer tiers based on existing widget data
  const offers = [
    {
      tier: "Lead Magnet",
      name: "Free Value Offer",
      description:
        "A downloadable resource or mini-training that attracts your ideal clients and demonstrates your expertise.",
      isFree: true,
    },
    {
      tier: "Frontend",
      name: "Starter Package",
      description:
        "Your entry-level paid offer that converts leads into paying clients with minimal commitment.",
      pricing: "Low barrier",
    },
    {
      tier: "Core",
      name: "Signature Program",
      description:
        "Your main revenue driver—the comprehensive solution that delivers transformation and builds recurring income.",
      pricing: "Primary revenue",
    },
  ];

  return (
    <section className="mb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Offer</h2>
        <p className="text-gray-600">
          Build a strategic value ladder that attracts leads, converts clients,
          and maximizes lifetime value
        </p>
      </div>

      <div className="space-y-4">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 transition-all duration-200"
            style={{
              boxShadow:
                "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-900 font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {offer.tier}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {offer.name}{" "}
                  {offer.isFree && (
                    <span className="text-sm font-normal text-green-600">
                      (Free)
                    </span>
                  )}
                </h3>
              </div>
              {offer.pricing && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">
                  {offer.pricing}
                </span>
              )}
            </div>
            <p className="text-gray-700 leading-relaxed">{offer.description}</p>
          </div>
        ))}
      </div>

      <Link
        to="/templates?category=offers"
        className="inline-flex items-center gap-2 mt-6 text-accent hover:text-accent-dark font-medium transition-colors group"
      >
        <span>View full value ladder</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </section>
  );
}
