import { useState } from "react";
import { BarChart2, Grid, Lightbulb, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import DropdownSection from "./DropdownSection";
import DropdownItem from "./DropdownItem";
import SignupModal from "./SignupModal";
import UpgradeModal from "./UpgradeModal";

export default function BusinessIdeasDropdown({ isOpen, onClose, triggerRef }) {
  const navigate = useNavigate();
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [pendingRoute, setPendingRoute] = useState("");

  const user = null;

  const items = [
    {
      title: "Founder Fit Assessment",
      badge: "Free",
      description: "Find your best business model in 2 minutes",
      icon: BarChart2,
      link: "/founder-fit",
      requiresAuth: true,
    },
    {
      title: "Business Model Matrix",
      badge: "Free",
      description: "Compare all 6 proven BCBA business models",
      icon: Grid,
      link: "/business-models",
      requiresAuth: true,
    },
    {
      title: "ABA Niche Database",
      badge: "Premium",
      description: "Explore 50+ validated specialty focuses",
      icon: Lightbulb,
      link: "/niche-database",
      requiresPaid: true,
    },
    {
      title: "Private BCBA Community",
      badge: "Free",
      description: "Network and get questions answered",
      icon: Users,
      link: "/community",
      requiresAuth: true,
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
        <DropdownSection>Discovery Tools</DropdownSection>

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
