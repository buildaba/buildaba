import { useState } from "react";
import { featureCategories } from "../data/featuresData";
import FeatureCard from "../components/FeatureCard";
import FeaturesSidebar from "../components/FeaturesSidebar";
import FeatureModal from "../components/FeatureModal";
import SEO from "../components/SEO";

export default function FeaturesPage() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(
    featureCategories[0]?.id || "",
  );

  const scrollToCategory = (categoryId) => {
    const element = document.getElementById(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      {/* Simplified Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Features
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            Everything you need to launch and scale your independent BCBA
            practice
          </p>
        </div>
      </section>

      {/* Mobile Category Dropdown */}
      <div className="lg:hidden bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              scrollToCategory(e.target.value);
            }}
            className="w-full px-4 py-3 text-base border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            {featureCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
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
                <div className="mb-6 md:mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h2>
                  <p className="text-sm md:text-base text-gray-600 mb-4">
                    {category.description}
                  </p>
                </div>

                {/* Features Grid - 3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
