import { useState, useMemo, useEffect } from "react";
import { Search } from "lucide-react";
import ToolCard from "../components/ToolCard";
import {
  STACKS,
  CATEGORIES,
  getAllTools,
  getToolsByStack,
  getToolsByCategory,
  getRecommendedTools,
  searchTools,
} from "../data/toolsData";

export default function ToolsPage() {
  const [selectedStack, setSelectedStack] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPricing, setSelectedPricing] = useState("all");
  const [showRecommendedOnly, setShowRecommendedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title =
      "BCBA Practice Tools: 8+ Essential Tools for Independent BCBAs | Build ABA";
  }, []);

  const handleAffiliateClick = (toolId, url) => {
    console.log(`Affiliate click tracked: ${toolId} -> ${url}`);
  };

  const filteredTools = useMemo(() => {
    let tools = getAllTools();

    if (selectedStack !== "all") {
      tools = getToolsByStack(selectedStack);
    }

    if (selectedCategory !== "all") {
      tools = tools.filter((tool) => tool.category === selectedCategory);
    }

    if (selectedPricing !== "all") {
      tools = tools.filter(
        (tool) =>
          tool.pricing.model.toLowerCase() === selectedPricing.toLowerCase(),
      );
    }

    if (showRecommendedOnly) {
      tools = tools.filter((tool) => tool.recommended);
    }

    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      tools = tools.filter(
        (tool) =>
          tool.name.toLowerCase().includes(lowerQuery) ||
          tool.descriptionShort.toLowerCase().includes(lowerQuery) ||
          tool.whyBCBAsUse.toLowerCase().includes(lowerQuery) ||
          tool.buildABANote.toLowerCase().includes(lowerQuery) ||
          tool.searchKeywords.some((keyword) => keyword.includes(lowerQuery)),
      );
    }

    return [...tools].sort((a, b) => b.popularityScore - a.popularityScore);
  }, [
    selectedStack,
    selectedCategory,
    selectedPricing,
    showRecommendedOnly,
    searchQuery,
  ]);

  const extractNumericPrice = (priceString) => {
    const match = priceString.match(/\$?(\d+)/);
    return match ? match[1] : null;
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "BCBA Practice Tools",
        description:
          "Curated directory of essential tools for launching and scaling your BCBA practice",
        numberOfItems: filteredTools.length,
        itemListElement: filteredTools.map((tool, index) => {
          const numericPrice = extractNumericPrice(tool.pricing.amount);
          const item = {
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.descriptionShort,
            applicationCategory: tool.category,
            operatingSystem: "Web",
            url: tool.websiteUrl,
          };

          if (numericPrice && tool.pricing.model !== "Free") {
            item.offers = {
              "@type": "Offer",
              price: numericPrice,
              priceCurrency: "USD",
            };
          }

          return {
            "@type": "ListItem",
            position: index + 1,
            item: item,
          };
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What tools do BCBAs need to start an independent practice?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BCBAs need three essential tools to launch: (1) Professional liability insurance (Next Insurance, $500/year), (2) HIPAA-compliant email and storage (Google Workspace with BAA, $6/month), and (3) Scheduling software (Cal.com, free tier). For clinical practices, add an EMR like Perspective ($149/month). For non-clinical work like parent coaching, add Skool ($99/month) for community building.",
            },
          },
          {
            "@type": "Question",
            name: "How much do BCBA practice tools cost per month?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Minimum monthly cost is $6-50 for essentials (Google Workspace + Cal.com free tier). Clinical practices run $155-200/month (add Perspective EMR). Non-clinical practices (parent coaching, consulting) run $105-150/month (add Skool). Many BCBAs spend $150-250/month total on their tech stack depending on revenue track.",
            },
          },
          {
            "@type": "Question",
            name: "What's the best alternative to CentralReach for solo BCBAs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Perspective is the top CentralReach alternative for solo/small BCBA practices. It costs less ($149/month vs $300+), has better UX, includes built-in credentialing and claims management, and doesn't require expensive multi-year contracts. It's specifically built for behavioral health providers rather than large ABA agencies.",
            },
          },
          {
            "@type": "Question",
            name: "Which AI tools should BCBAs use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BCBAs should use three AI tools: (1) Perplexity for research (cites ABA sources), (2) ChatGPT or Claude for content creation (parent handouts, blog posts), and (3) Google NotebookLM for analyzing research papers and session data. Use Lindy for automating admin tasks like email triage and scheduling. Never use AI to replace clinical judgment on treatment decisions.",
            },
          },
          {
            "@type": "Question",
            name: "Do I need HIPAA-compliant tools for parent coaching?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No, parent coaching that focuses on educational content (not individualized treatment plans) typically doesn't require HIPAA compliance. Tools like Skool, regular Gmail, and Calendly are fine for non-clinical parent coaching groups. If you're providing clinical supervision or individual treatment plans, you need HIPAA-compliant tools (Google Workspace with BAA, Perspective EMR).",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            BCBA Practice Tools
          </h1>
          <p className="text-lg text-gray-600">
            {filteredTools.length} curated tools to launch and scale your
            independent BCBA practice
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-accent transition"
          />
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">STACKS</h2>
          <div className="flex flex-wrap gap-2">
            {STACKS.map((stack) => (
              <button
                key={stack.id}
                onClick={() => setSelectedStack(stack.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedStack === stack.id
                    ? "bg-accent text-gray-900"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {stack.emoji} {stack.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            CATEGORIES
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  selectedCategory === category.id
                    ? "bg-accent text-gray-900"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">PRICING</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedPricing("all")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedPricing === "all"
                  ? "bg-accent text-gray-900"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              All Pricing
            </button>
            <button
              onClick={() => setSelectedPricing("free")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedPricing === "free"
                  ? "bg-accent text-gray-900"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Free
            </button>
            <button
              onClick={() => setSelectedPricing("freemium")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedPricing === "freemium"
                  ? "bg-accent text-gray-900"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Freemium
            </button>
            <button
              onClick={() => setSelectedPricing("paid")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedPricing === "paid"
                  ? "bg-accent text-gray-900"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Paid
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowRecommendedOnly(!showRecommendedOnly)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                showRecommendedOnly
                  ? "bg-accent text-gray-900"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }
              `}
            >
              ⭐ Build ABA Picks Only
            </button>
          </div>

          <p className="text-sm text-gray-600">
            Showing {filteredTools.length}{" "}
            {filteredTools.length === 1 ? "tool" : "tools"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              onVisitClick={handleAffiliateClick}
            />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No tools found matching your criteria
            </p>
            <button
              onClick={() => {
                setSelectedStack("all");
                setSelectedCategory("all");
                setSelectedPricing("all");
                setShowRecommendedOnly(false);
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 bg-accent text-gray-900 rounded-lg font-medium hover:bg-accent-dark transition"
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="bg-accent-light border-2 border-accent rounded-2xl p-8 mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Need help choosing the right tools?
            </h2>
            <p className="text-gray-700 mb-6">
              Join 500+ BCBAs in our free Skool community to get expert guidance
              on which tools fit your practice goals, revenue track, and budget.
            </p>
            <button className="px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition">
              Join Free Skool Community
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div
              itemScope
              itemType="https://schema.org/Question"
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 itemProp="name" className="font-semibold text-gray-900 mb-2">
                What tools do BCBAs need to start an independent practice?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text" className="text-gray-700">
                  BCBAs need three essential tools to launch: (1) Professional
                  liability insurance (Next Insurance, $500/year), (2)
                  HIPAA-compliant email and storage (Google Workspace with BAA,
                  $6/month), and (3) Scheduling software (Cal.com, free tier).
                  For clinical practices, add an EMR like Perspective
                  ($149/month). For non-clinical work like parent coaching, add
                  Skool ($99/month) for community building.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemType="https://schema.org/Question"
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 itemProp="name" className="font-semibold text-gray-900 mb-2">
                How much do BCBA practice tools cost per month?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text" className="text-gray-700">
                  Minimum monthly cost is $6-50 for essentials (Google Workspace
                  + Cal.com free tier). Clinical practices run $155-200/month
                  (add Perspective EMR). Non-clinical practices (parent
                  coaching, consulting) run $105-150/month (add Skool). Many
                  BCBAs spend $150-250/month total on their tech stack depending
                  on revenue track.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemType="https://schema.org/Question"
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 itemProp="name" className="font-semibold text-gray-900 mb-2">
                What's the best alternative to CentralReach for solo BCBAs?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text" className="text-gray-700">
                  Perspective is the top CentralReach alternative for solo/small
                  BCBA practices. It costs less ($149/month vs $300+), has
                  better UX, includes built-in credentialing and claims
                  management, and doesn't require expensive multi-year
                  contracts. It's specifically built for behavioral health
                  providers rather than large ABA agencies.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemType="https://schema.org/Question"
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 itemProp="name" className="font-semibold text-gray-900 mb-2">
                Which AI tools should BCBAs use?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text" className="text-gray-700">
                  BCBAs should use three AI tools: (1) Perplexity for research
                  (cites ABA sources), (2) ChatGPT or Claude for content
                  creation (parent handouts, blog posts), and (3) Google
                  NotebookLM for analyzing research papers and session data. Use
                  Lindy for automating admin tasks like email triage and
                  scheduling. Never use AI to replace clinical judgment on
                  treatment decisions.
                </p>
              </div>
            </div>

            <div
              itemScope
              itemType="https://schema.org/Question"
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 itemProp="name" className="font-semibold text-gray-900 mb-2">
                Do I need HIPAA-compliant tools for parent coaching?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text" className="text-gray-700">
                  No, parent coaching that focuses on educational content (not
                  individualized treatment plans) typically doesn't require
                  HIPAA compliance. Tools like Skool, regular Gmail, and
                  Calendly are fine for non-clinical parent coaching groups. If
                  you're providing clinical supervision or individual treatment
                  plans, you need HIPAA-compliant tools (Google Workspace with
                  BAA, Perspective EMR).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
