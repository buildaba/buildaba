import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function BuildingPromptsWidget() {
  const prompts = [
    {
      emoji: "📢",
      title: "Ad Creatives",
      description: "High-converting copy and creative concepts",
      link: "/templates?category=marketing",
    },
    {
      emoji: "🎨",
      title: "Brand Package",
      description: "Complete brand identity with logo, colors, voice",
      link: "/templates?category=branding",
    },
    {
      emoji: "🌐",
      title: "Landing Page",
      description: "Copy + wireframe blocks",
      link: "/templates?category=website",
    },
  ];

  return (
    <div
      className="bg-white rounded-xl p-6 transition-all duration-200"
      style={{
        boxShadow:
          "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
      }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-accent" />
          <h3 className="text-sm font-semibold text-gray-900">
            Start Building in 1-click
          </h3>
        </div>
        <p className="text-xs text-gray-600">
          Turn this track into your business with pre-built templates
        </p>
      </div>

      {/* Prompt Links */}
      <div className="space-y-2 mb-4">
        {prompts.map((prompt, index) => (
          <Link
            key={index}
            to={prompt.link}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <span className="text-lg flex-shrink-0">{prompt.emoji}</span>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 group-hover:text-accent transition-colors">
                {prompt.title}
              </h4>
              <p className="text-xs text-gray-600 leading-snug">
                {prompt.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* View All CTA */}
      <Link
        to="/templates"
        className="block text-center py-2 text-xs font-medium text-accent hover:text-accent-dark transition-colors border-t border-gray-100 pt-3"
      >
        View all templates →
      </Link>
    </div>
  );
}
