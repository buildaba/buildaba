import { useState } from "react";
import { featureCategories } from "../data/featuresData";
import FeatureCard from "../components/FeatureCard";
import FeaturesSidebar from "../components/FeaturesSidebar";
import FeatureModal from "../components/FeatureModal";

export default function FeaturesPage() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simplified Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Features</h1>
          <p className="text-lg text-gray-600">
            Everything you need to launch and scale your independent BCBA
            practice
          </p>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-12">
          {/* Sticky Sidebar */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <FeaturesSidebar categories={featureCategories} />
          </aside>

          {/* Features Grid */}
          <main className="flex-1">
            {featureCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="mb-20 scroll-mt-24"
              >
                {/* Category Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h2>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                </div>

                {/* Features Grid - 3 columns */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {category.features.map((feature) => (
                    <FeatureCard
                      key={feature.id}
                      feature={feature}
                      onClick={() =>
                        feature.tier !== "comingSoon" &&
                        setSelectedFeature(feature)
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </main>
        </div>
      </div>

      {/* Feature Modal */}
      {selectedFeature && (
        <FeatureModal
          feature={selectedFeature}
          onClose={() => setSelectedFeature(null)}
        />
      )}
    </div>
  );
}
