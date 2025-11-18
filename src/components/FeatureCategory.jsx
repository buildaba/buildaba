export default function FeatureCategory({
  category,
  children,
  variant = "default",
}) {
  const gridClasses = {
    default: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
    compact: "grid md:grid-cols-2 lg:grid-cols-4 gap-4",
    twoCol: "grid md:grid-cols-2 gap-6",
  };

  const featureCount = category.features ? category.features.length : 0;

  return (
    <section className="mb-16">
      {/* Category Header */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {category.name}
        </h2>
        <p className="text-sm text-gray-500 font-medium mb-3">
          {featureCount} {featureCount === 1 ? "feature" : "features"}
        </p>
        <p className="text-xl text-gray-700 mb-2 font-medium">
          {category.headline}
        </p>
        {category.description && (
          <p className="text-gray-600 max-w-3xl mx-auto">
            {category.description}
          </p>
        )}
      </div>

      {/* Features Grid */}
      <div className={gridClasses[variant] || gridClasses.default}>
        {children}
      </div>
    </section>
  );
}
