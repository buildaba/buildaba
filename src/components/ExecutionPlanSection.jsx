import { ArrowRight } from "lucide-react";

export default function ExecutionPlanSection({ track }) {
  const getExecutionPlan = () => {
    if (track.trackCode === "PC") {
      return {
        headline: "Your 90-day parent coaching launch roadmap",
        description:
          "Build your parent coaching practice systematically—from positioning to first paying clients. Follow our proven framework used by 200+ BCBAs who launched in 90 days or less.",
        phases: [
          {
            phase: "Month 1: Foundation",
            steps: [
              "Define your niche (age group, behavior type, or family situation)",
              "Create your lead magnet (checklist, mini-training, or assessment)",
              "Build simple landing page and scheduling system",
              "Set up payment processing and client agreements",
            ],
          },
          {
            phase: "Month 2: Marketing",
            steps: [
              "Launch organic social media content strategy (3-5 posts/week)",
              "Connect with local pediatricians and therapists for referrals",
              "Join parent Facebook groups and provide value (no selling)",
              "Test paid ads to 2-3 audience segments ($300-500 budget)",
            ],
          },
          {
            phase: "Month 3: Client Delivery",
            steps: [
              "Onboard first 3-5 clients through free consultation offers",
              "Deliver coaching packages and collect testimonials",
              "Refine your process based on client feedback",
              "Build case studies and prepare for scaling",
            ],
          },
        ],
      };
    } else if (track.trackCode === "EDU") {
      return {
        headline: "Your school consulting go-to-market strategy",
        description:
          "Land your first district contracts through strategic outreach and positioning. Schools have budgets—you just need to speak their language.",
        phases: [
          {
            phase: "Weeks 1-4: Positioning",
            steps: [
              "Research district pain points and federal IDEA priorities",
              "Create educator-focused training packages (3-tier pricing)",
              "Build credibility materials (case studies, certifications)",
              "Set up invoicing for institutional contracts",
            ],
          },
          {
            phase: "Weeks 5-8: Outreach",
            steps: [
              "Identify 10-15 target districts in your service area",
              "Connect with special ed directors via LinkedIn and email",
              'Offer free 60-minute "lunch & learn" trainings to build relationships',
              "Attend district professional development planning meetings",
            ],
          },
          {
            phase: "Weeks 9-12: Contracting",
            steps: [
              "Propose 3-session pilot program ($2,500-5,000)",
              "Deliver exceptional value and collect teacher feedback",
              "Secure annual contract renewal for following school year",
              "Expand to 2-3 additional districts through referrals",
            ],
          },
        ],
      };
    } else {
      return {
        headline: `Launch your ${track.name.toLowerCase()} business in 90 days`,
        description: `Follow our proven launch framework adapted specifically for ${track.name.toLowerCase()}. Get from concept to revenue systematically.`,
        phases: [
          {
            phase: "Phase 1: Foundation (Weeks 1-4)",
            steps: [
              "Define your target market and unique positioning",
              "Create your core offer and pricing structure",
              "Set up essential business infrastructure",
              "Build credibility assets (website, case studies)",
            ],
          },
          {
            phase: "Phase 2: Marketing (Weeks 5-8)",
            steps: [
              "Launch lead generation strategy (organic + paid)",
              "Build referral partnerships in your network",
              "Create content that attracts ideal clients",
              "Test and optimize your messaging",
            ],
          },
          {
            phase: "Phase 3: Client Delivery (Weeks 9-12)",
            steps: [
              "Onboard first clients and deliver exceptional value",
              "Collect testimonials and refine your process",
              "Build systems for consistent delivery",
              "Plan scaling strategy for month 4 and beyond",
            ],
          },
        ],
      };
    }
  };

  const content = getExecutionPlan();

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Execution Plan
        </h2>
      </div>

      <div
        className="bg-white rounded-xl p-8 transition-all duration-200"
        style={{
          boxShadow:
            "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
        }}
      >
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {content.headline}
        </h3>

        <p className="text-gray-700 leading-relaxed mb-8">
          {content.description}
        </p>

        {/* Execution Phases */}
        <div className="space-y-6 mb-6">
          {content.phases.map((phase, index) => (
            <div key={index}>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-gray-900 font-bold text-sm">
                  {index + 1}
                </div>
                <h4 className="text-base font-bold text-gray-900">
                  {phase.phase}
                </h4>
              </div>
              <ul className="ml-11 space-y-2">
                {phase.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-1">→</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-800">
            <span className="font-semibold text-gray-900">
              💰 Build ABA Guarantee:
            </span>{" "}
            Follow this roadmap inside our program and get your first paying
            client within 90 days—or get a full refund. No questions asked.
          </p>
        </div>

        <button className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors group">
          <span>View detailed execution strategy</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
