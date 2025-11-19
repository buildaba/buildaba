import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  templatesManifest,
  templateCategories,
  getTemplatesByCategory,
  getTemplatesByTrack,
  searchTemplates,
} from "../data/templates/manifest";
import { tracks } from "../data/tracks";
import TemplateCard from "../components/TemplateCard";
import TemplatePreviewModal from "../components/TemplatePreviewModal";
import { Search } from "lucide-react";
import SEO from "../components/SEO";

export default function TemplatesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [displayCount, setDisplayCount] = useState(24);

  const categoryFilter = searchParams.get("category") || "all";
  const trackFilter = searchParams.get("track") || "";
  const searchQuery = searchParams.get("search") || "";

  const filteredTemplates = useMemo(() => {
    let results = templatesManifest;

    if (categoryFilter !== "all") {
      results = getTemplatesByCategory(categoryFilter);
    }

    if (trackFilter) {
      results = results.filter((t) => t.trackCodes.includes(trackFilter));
    }

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      results = results.filter(
        (t) =>
          t.title.toLowerCase().includes(lowerQuery) ||
          t.previewContent.toLowerCase().includes(lowerQuery) ||
          t.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)),
      );
    }

    return results;
  }, [categoryFilter, trackFilter, searchQuery]);

  const displayedTemplates = filteredTemplates.slice(0, displayCount);
  const hasMore = displayedTemplates.length < filteredTemplates.length;

  const handleCategoryChange = (categorySlug) => {
    const params = new URLSearchParams(searchParams);
    if (categorySlug === "all") {
      params.delete("category");
    } else {
      params.set("category", categorySlug);
    }
    setSearchParams(params);
    setDisplayCount(24);
  };

  const handleTrackChange = (trackCode) => {
    const params = new URLSearchParams(searchParams);
    if (trackFilter === trackCode) {
      params.delete("track");
    } else {
      params.set("track", trackCode);
    }
    setSearchParams(params);
    setDisplayCount(24);
  };

  const handleSearchChange = (e) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) {
      params.set("search", e.target.value);
    } else {
      params.delete("search");
    }
    setSearchParams(params);
    setDisplayCount(24);
  };

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setShowPreviewModal(true);
  };

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 24);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Template Library
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            {templatesManifest.length}+ professional templates to launch and
            grow your BCBA practice
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="mb-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-3 text-base border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {templateCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.slug)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  categoryFilter === category.slug ||
                  (categoryFilter === "" && category.slug === "all")
                    ? "bg-accent text-gray-900"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-500 py-2">Filter by track:</span>
            {tracks.slice(0, 6).map((track) => (
              <button
                key={track.code}
                onClick={() => handleTrackChange(track.code)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  trackFilter === track.code
                    ? "bg-accent text-gray-900"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                }`}
              >
                {track.code}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {displayedTemplates.length} of {filteredTemplates.length}{" "}
            templates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayedTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onPreview={handlePreview}
            />
          ))}
        </div>

        {displayedTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No templates found matching your criteria.
            </p>
          </div>
        )}

        {hasMore && (
          <div className="text-center">
            <button
              onClick={handleLoadMore}
              className="px-6 py-3.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 active:bg-gray-100 transition"
            >
              Load More Templates
            </button>
          </div>
        )}
      </div>

      {showPreviewModal && selectedTemplate && (
        <TemplatePreviewModal
          template={selectedTemplate}
          onClose={() => setShowPreviewModal(false)}
        />
      )}
    </div>
  );
}
