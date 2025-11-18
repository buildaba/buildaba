import { useState, useRef, cloneElement } from "react";
import { ChevronDown } from "lucide-react";

export default function NavItem({ label, dropdown, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsOpen(true);
    }, 100);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 250);
  };

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  if (!dropdown) {
    return children;
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={triggerRef}
        onClick={handleClick}
        className={`
          flex items-center gap-1.5 px-3.5 py-2 rounded-lg
          text-sm font-medium transition-all
          ${
            isOpen
              ? "bg-accent-light text-gray-900"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          }
        `}
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {dropdown &&
        cloneElement(dropdown, {
          isOpen,
          onClose: () => setIsOpen(false),
          triggerRef,
        })}
    </div>
  );
}
