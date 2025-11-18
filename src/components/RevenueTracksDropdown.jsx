import { useState } from "react";
import { Activity, HelpCircle, Calculator, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import DropdownSection from "./DropdownSection";
import DropdownItem from "./DropdownItem";
import SignupModal from "./SignupModal";
import UpgradeModal from "./UpgradeModal";

export default function RevenueTracksDropdown({ isOpen, onClose, triggerRef }) {
  const navigate = useNavigate();
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [pendingRoute, setPendingRoute] = useState("");

  const user = null;

  const items = [
    {
      title: "Track Intelligence Dashboards",
      badge: "Free",
      description: "16 widgets per track analyzing market opportunity",
      icon: Activity,
      link: "/tracks",
      requiresAuth: false,
    },
    {
      title: "Track Finder Quiz",
      badge: "Free",
      description: "Get your top 3 recommended revenue tracks in 3 minutes",
      icon: HelpCircle,
      link: "/quiz",
      requiresAuth: false,
    },
    {
      title: "Revenue Calculators",
      badge: "Free",
      description: "Model your MRR, conversion rates, and projections",
      icon: Calculator,
      link: "/calculators",
      requiresAuth: true,
    },
    {
      title: "Template Library",
      badge: "Premium",
      description: "100+ scripts, forms, and checklists for each track",
      icon: FileText,
      link: "/templates",
      requiresPaid: true,
    },
  ];

  const handleItemClick = (item) => {
    if (item.requiresPaid) {
      if (!user) {
        setSelectedFeature(item.title);
        setPendingRoute(item.link);
        setSignupModalOpen(true);
        onClose();
        return;
      }
      if (user.tier !== "pro" && user.tier !== "starter") {
        setSelectedFeature(item.title);
        setPendingRoute(item.link);
        setUpgradeModalOpen(true);
        onClose();
        return;
      }
      navigate(item.link);
      onClose();
      return;
    }

    if (item.requiresAuth && !user) {
      setSelectedFeature(item.title);
      setPendingRoute(item.link);
      setSignupModalOpen(true);
      onClose();
      return;
    }

    navigate(item.link);
    onClose();
  };

  return (
    <>
      <Dropdown isOpen={isOpen} onClose={onClose} triggerRef={triggerRef}>
        <DropdownSection>Featured Tools</DropdownSection>

        {items.map((item) => (
          <DropdownItem
            key={item.title}
            icon={item.icon}
            title={item.title}
            badge={item.badge}
            description={item.description}
            onClick={() => handleItemClick(item)}
          />
        ))}
      </Dropdown>

      <SignupModal
        isOpen={signupModalOpen}
        onClose={() => setSignupModalOpen(false)}
        featureName={selectedFeature}
      />

      <UpgradeModal
        isOpen={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        featureName={selectedFeature}
      />
    </>
  );
}
