import { useState, useEffect } from "react";

export default function FeaturesSidebar({ categories }) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map((cat) => document.getElementById(cat.id));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        if (section) {
          const { top, bottom } = section.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;

          if (
            scrollPosition >= absoluteTop &&
            scrollPosition < absoluteBottom
          ) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [categories]);

  const scrollToSection = (categoryId) => {
    const section = document.getElementById(categoryId);
    if (section) {
      const offset = 100;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-24 h-fit">
      <nav className="space-y-1">
        {categories.map((category) => {
          const isActive = activeSection === category.id;
          return (
            <button
              key={category.id}
              onClick={() => scrollToSection(category.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <div className="text-sm">{category.name}</div>
              <div className="text-xs mt-0.5 opacity-75">
                {category.features.length} features
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
