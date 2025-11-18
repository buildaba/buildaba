import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Shield, FileText, Database, FolderOpen } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { AccordionSection } from "./dashboard/WorkspaceFeatureCard";
import PreviewRow from "./dashboard/PreviewRow";

const SECTION_ICONS = {
  scope_ethics: Shield,
  client_agreements: FileText,
  hipaa_kit: Database,
  records_retention: FolderOpen,
};

const SECTION_TITLES = {
  scope_ethics: "Scope & Ethics Guardrails",
  client_agreements: "Client Agreements & Money Systems",
  hipaa_kit: "HIPAA-Ready Operations Kit",
  records_retention: "Records & Retention Basics",
};

const SECTION_PREVIEWS = {
  scope_ethics: [
    "12 dual relationship scenarios with BACB-compliant responses",
    "Avoid ethics complaints with boundary-setting scripts",
  ],
  client_agreements: [
    "15+ fee agreements tested across 6 revenue tracks",
    "Prevent no-shows with proven cancellation policies",
  ],
  hipaa_kit: [
    "Avoid $50K+ HIPAA fines with ready-to-sign BAA templates",
    "Breach response playbook cuts investigation time by 70%",
  ],
  records_retention: [
    "State-by-state retention rules for all 50 states compiled",
    "Reduce audit risk with secure disposal checklists",
  ],
};

const SECTION_ORDER = [
  "scope_ethics",
  "client_agreements",
  "hipaa_kit",
  "records_retention",
];

export default function ComplianceSystem() {
  const navigate = useNavigate();
  const { userTier } = useAuth();
  const [expandedSection, setExpandedSection] = useState(null);

  const isSectionLocked = (section) => {
    return userTier !== "paid";
  };

  const toggleSection = (e, section) => {
    e.stopPropagation();
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full h-full flex flex-col">
      <button
        onClick={() => navigate("/compliance-system")}
        className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left flex-shrink-0"
      >
        <h3 className="font-semibold text-gray-900 mb-1 truncate">
          Compliance Operating System
        </h3>
        <p className="text-xs text-gray-500">
          4 essential compliance frameworks for your practice
        </p>
      </button>

      <div className="divide-y divide-gray-100 flex-1">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section];
          const isLocked = isSectionLocked(section);
          const previewBullets = SECTION_PREVIEWS[section] || [];
          const isExpanded = expandedSection === section;

          return (
            <AccordionSection
              key={section}
              icon={isLocked ? Lock : Icon}
              title={SECTION_TITLES[section]}
              badge={
                isLocked
                  ? { text: "Premium", className: "bg-gray-100 text-gray-600" }
                  : null
              }
              isExpanded={isExpanded}
              onToggle={(e) => toggleSection(e, section)}
              isLocked={isLocked}
            >
              {previewBullets.map((bullet, idx) => (
                <PreviewRow key={idx}>{bullet}</PreviewRow>
              ))}
            </AccordionSection>
          );
        })}
      </div>

      {SECTION_ORDER.some((section) => isSectionLocked(section)) && (
        <button
          onClick={() => navigate("/compliance-system")}
          className="w-full bg-[#f8d481] border-t border-gray-200 px-4 py-3 text-center hover:bg-[#f5c961] transition flex-shrink-0"
        >
          <p className="text-sm font-medium text-gray-900">
            Join 200+ BCBAs securing their practices inside
          </p>
        </button>
      )}
    </div>
  );
}
