import React, { useState } from "react";
import {
  CheckCircle,
  Circle,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  Briefcase,
  Target,
  Home,
  Zap,
} from "lucide-react";

export default function ClinicalNonClinicalGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: "income_goal",
      question: "What is your annual income goal for Year 1?",
      icon: DollarSign,
      options: [
        {
          value: "clinical_heavy",
          label: "$60K-$80K",
          description: "Steady, predictable income",
        },
        {
          value: "balanced",
          label: "$80K-$120K",
          description: "Growth with stability",
        },
        {
          value: "nonclinical_heavy",
          label: "$120K+",
          description: "High growth potential",
        },
      ],
    },
    {
      id: "work_style",
      question: "How do you prefer to spend your work hours?",
      icon: Briefcase,
      options: [
        {
          value: "clinical_heavy",
          label: "Direct client work",
          description: "1-on-1 therapy sessions",
        },
        {
          value: "balanced",
          label: "Mix of both",
          description: "Some clinical, some consulting",
        },
        {
          value: "nonclinical_heavy",
          label: "Strategy & systems",
          description: "Program design, training, consulting",
        },
      ],
    },
    {
      id: "scalability",
      question: "How important is business scalability to you?",
      icon: TrendingUp,
      options: [
        {
          value: "clinical_heavy",
          label: "Not a priority",
          description: "Income tied to my hours is fine",
        },
        {
          value: "balanced",
          label: "Moderately important",
          description: "Some leverage would be nice",
        },
        {
          value: "nonclinical_heavy",
          label: "Very important",
          description: "I want to scale beyond my time",
        },
      ],
    },
    {
      id: "startup_speed",
      question: "How quickly do you need to generate revenue?",
      icon: Zap,
      options: [
        {
          value: "clinical_heavy",
          label: "Immediately",
          description: "Need cash flow in 30-60 days",
        },
        {
          value: "balanced",
          label: "Within 90 days",
          description: "Can build while earning",
        },
        {
          value: "nonclinical_heavy",
          label: "Can wait 3-6 months",
          description: "Willing to invest time upfront",
        },
      ],
    },
    {
      id: "admin_tolerance",
      question: "How do you feel about administrative work?",
      icon: Target,
      options: [
        {
          value: "nonclinical_heavy",
          label: "I enjoy it",
          description: "Love building systems",
        },
        {
          value: "balanced",
          label: "Neutral",
          description: "I can handle the essentials",
        },
        {
          value: "clinical_heavy",
          label: "I avoid it",
          description: "Want to minimize admin time",
        },
      ],
    },
    {
      id: "team_building",
      question: "Do you want to build and manage a team?",
      icon: Users,
      options: [
        {
          value: "clinical_heavy",
          label: "No, solo practice",
          description: "Just me and my clients",
        },
        {
          value: "balanced",
          label: "Maybe 1-2 people",
          description: "Small support team",
        },
        {
          value: "nonclinical_heavy",
          label: "Yes, a full team",
          description: "Scale with RBTs and staff",
        },
      ],
    },
    {
      id: "flexibility",
      question: "How important is schedule flexibility?",
      icon: Clock,
      options: [
        {
          value: "nonclinical_heavy",
          label: "Critical",
          description: "Need full control of my time",
        },
        {
          value: "balanced",
          label: "Important",
          description: "Want some flexibility",
        },
        {
          value: "clinical_heavy",
          label: "Not essential",
          description: "Consistent schedule is fine",
        },
      ],
    },
    {
      id: "insurance",
      question: "How comfortable are you with insurance billing?",
      icon: Home,
      options: [
        {
          value: "clinical_heavy",
          label: "Very comfortable",
          description: "Ready to credential and bill",
        },
        {
          value: "balanced",
          label: "Learning",
          description: "Willing to figure it out",
        },
        {
          value: "nonclinical_heavy",
          label: "Want to avoid",
          description: "Prefer private pay/B2B",
        },
      ],
    },
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const calculateResults = () => {
    const scores = {
      clinical_heavy: 0,
      balanced: 0,
      nonclinical_heavy: 0,
    };

    Object.values(answers).forEach((answer) => {
      scores[answer] = (scores[answer] || 0) + 1;
    });

    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const percentages = {
      clinical: Math.round((scores.clinical_heavy / total) * 100) || 0,
      balanced: Math.round((scores.balanced / total) * 100) || 0,
      nonclinical: Math.round((scores.nonclinical_heavy / total) * 100) || 0,
    };

    let recommendation = "Balanced Hybrid Model";
    let trackColor = "bg-purple-500";

    if (percentages.clinical >= 50) {
      recommendation = "Clinical-First Track";
      trackColor = "bg-blue-500";
    } else if (percentages.nonclinical >= 50) {
      recommendation = "Non-Clinical Track";
      trackColor = "bg-green-500";
    }

    return { percentages, recommendation, trackColor, scores };
  };

  const ResultsView = () => {
    const { percentages, recommendation, trackColor } = calculateResults();

    const trackDetails = {
      "Clinical-First Track": {
        title: "Clinical-First Track",
        subtitle: "Direct therapy services as your primary revenue",
        color: "blue",
        strengths: [
          "Fastest path to revenue (30-60 days)",
          "Predictable income per client",
          "Direct insurance reimbursement",
          "Clear clinical protocols to follow",
        ],
        challenges: [
          "Income capped by billable hours",
          "Insurance credentialing required",
          "Administrative burden (notes, billing)",
          "Harder to scale beyond your time",
        ],
        nextSteps: [
          "Get credentialed with 2-3 major payers",
          "Build intake and assessment systems",
          "Create behavior intervention plan templates",
          "Set up practice management software",
        ],
        timeline: "Revenue in 30-60 days",
        income: "$60K-$100K Year 1",
      },
      "Non-Clinical Track": {
        title: "Non-Clinical Track",
        subtitle: "Consulting, training, and program design",
        color: "green",
        strengths: [
          "Scalable beyond your hours",
          "Higher hourly rates ($150-$300+)",
          "No insurance billing required",
          "Location-independent work",
        ],
        challenges: [
          "Longer sales cycles (60-120 days)",
          "Requires strong business development",
          "Need proven results/case studies",
          "Building authority takes time",
        ],
        nextSteps: [
          "Define your signature service offering",
          "Build case studies and portfolio",
          "Create lead generation system (content + outreach)",
          "Develop your sales process and proposals",
        ],
        timeline: "Revenue in 90-120 days",
        income: "$80K-$200K+ Year 1",
      },
      "Balanced Hybrid Model": {
        title: "Balanced Hybrid Model",
        subtitle: "Clinical services + consulting revenue streams",
        color: "purple",
        strengths: [
          "Diversified income streams",
          "Clinical work funds consulting growth",
          "Flexibility to pivot based on demand",
          "Best of both worlds",
        ],
        challenges: [
          "Managing multiple business models",
          "Context switching between clinical/consulting",
          "More complex systems needed",
          "Requires careful time allocation",
        ],
        nextSteps: [
          "Start clinical for immediate cashflow",
          "Layer in 1 consulting service (training or assessments)",
          "Build systems for both tracks",
          "Set boundaries (e.g., clinical 3 days, consulting 2 days)",
        ],
        timeline: "Clinical revenue in 30-60 days, consulting in 90 days",
        income: "$80K-$150K Year 1",
      },
    };

    const details = trackDetails[recommendation];

    return (
      <div className="w-full max-w-4xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${trackColor} bg-opacity-10 mb-4`}
          >
            <Target className={`w-8 h-8 text-${details.color}-600`} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Your Recommended Track
          </h2>
          <div className="space-y-1">
            <h3 className={`text-2xl font-semibold text-${details.color}-600`}>
              {details.title}
            </h3>
            <p className="text-gray-600">{details.subtitle}</p>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <h4 className="font-semibold text-gray-900 mb-4">
            Your Profile Breakdown
          </h4>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-blue-700">
                  Clinical Focus
                </span>
                <span className="text-gray-600">{percentages.clinical}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${percentages.clinical}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-purple-700">
                  Hybrid Balanced
                </span>
                <span className="text-gray-600">{percentages.balanced}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${percentages.balanced}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-green-700">
                  Non-Clinical Focus
                </span>
                <span className="text-gray-600">
                  {percentages.nonclinical}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${percentages.nonclinical}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <Clock className={`w-8 h-8 text-${details.color}-600 mb-3`} />
            <h4 className="font-semibold text-gray-900 mb-1">
              Time to Revenue
            </h4>
            <p className="text-gray-600 text-sm">{details.timeline}</p>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <DollarSign className={`w-8 h-8 text-${details.color}-600 mb-3`} />
            <h4 className="font-semibold text-gray-900 mb-1">
              Income Potential
            </h4>
            <p className="text-gray-600 text-sm">{details.income}</p>
          </div>
        </div>

        {/* Strengths and Challenges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Strengths of This Track
            </h4>
            <ul className="space-y-2">
              {details.strengths.map((strength, idx) => (
                <li
                  key={idx}
                  className="text-sm text-gray-700 flex items-start gap-2"
                >
                  <span className="text-green-600 mt-1">â€¢</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-600" />
              Challenges to Prepare For
            </h4>
            <ul className="space-y-2">
              {details.challenges.map((challenge, idx) => (
                <li
                  key={idx}
                  className="text-sm text-gray-700 flex items-start gap-2"
                >
                  <span className="text-amber-600 mt-1">â€¢</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ArrowRight className={`w-5 h-5 text-${details.color}-600`} />
            Your Next 4 Steps
          </h4>
          <div className="space-y-3">
            {details.nextSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full bg-${details.color}-500 text-white flex items-center justify-center text-sm font-semibold`}
                >
                  {idx + 1}
                </div>
                <p className="text-sm text-gray-700 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">
            Ready to Build Your Practice?
          </h3>
          <p className="text-blue-100 mb-6">
            Get the complete roadmap, templates, and support to launch in 90
            days.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Join Build ABA â†’
          </button>
        </div>

        {/* Restart */}
        <div className="text-center">
          <button
            onClick={handleRestart}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium"
          >
            â† Retake Assessment
          </button>
        </div>
      </div>
    );
  };

  if (showResults) {
    return <ResultsView />;
  }

  const currentQ = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const Icon = currentQ.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Progress Bar */}
        <div className="h-2 bg-gray-200">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 mb-4">
              <Icon className="w-8 h-8 text-purple-600" />
            </div>
            <div className="text-sm text-gray-500 mb-2">
              Question {currentStep + 1} of {questions.length}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {currentQ.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {currentQ.options.map((option) => {
              const isSelected = answers[currentQ.id] === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(currentQ.id, option.value)}
                  className={`w-full p-5 rounded-xl border-2 text-left transition-all ${
                    isSelected
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {isSelected ? (
                        <CheckCircle className="w-6 h-6 text-purple-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">
                        {option.label}
                      </div>
                      <div className="text-sm text-gray-600">
                        {option.description}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={!answers[currentQ.id]}
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all ${
                answers[currentQ.id]
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {currentStep === questions.length - 1 ? "See Results" : "Next"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
