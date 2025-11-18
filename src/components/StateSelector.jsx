import { useState, useRef, useEffect } from "react";

const US_STATES = [
  { text: "Alabama", value: "AL" },
  { text: "Alaska", value: "AK" },
  { text: "Arizona", value: "AZ" },
  { text: "Arkansas", value: "AR" },
  { text: "California", value: "CA" },
  { text: "Colorado", value: "CO" },
  { text: "Connecticut", value: "CT" },
  { text: "Delaware", value: "DE" },
  { text: "Florida", value: "FL" },
  { text: "Georgia", value: "GA" },
  { text: "Hawaii", value: "HI" },
  { text: "Idaho", value: "ID" },
  { text: "Illinois", value: "IL" },
  { text: "Indiana", value: "IN" },
  { text: "Iowa", value: "IA" },
  { text: "Kansas", value: "KS" },
  { text: "Kentucky", value: "KY" },
  { text: "Louisiana", value: "LA" },
  { text: "Maine", value: "ME" },
  { text: "Maryland", value: "MD" },
  { text: "Massachusetts", value: "MA" },
  { text: "Michigan", value: "MI" },
  { text: "Minnesota", value: "MN" },
  { text: "Mississippi", value: "MS" },
  { text: "Missouri", value: "MO" },
  { text: "Montana", value: "MT" },
  { text: "Nebraska", value: "NE" },
  { text: "Nevada", value: "NV" },
  { text: "New Hampshire", value: "NH" },
  { text: "New Jersey", value: "NJ" },
  { text: "New Mexico", value: "NM" },
  { text: "New York", value: "NY" },
  { text: "North Carolina", value: "NC" },
  { text: "North Dakota", value: "ND" },
  { text: "Ohio", value: "OH" },
  { text: "Oklahoma", value: "OK" },
  { text: "Oregon", value: "OR" },
  { text: "Pennsylvania", value: "PA" },
  { text: "Rhode Island", value: "RI" },
  { text: "South Carolina", value: "SC" },
  { text: "South Dakota", value: "SD" },
  { text: "Tennessee", value: "TN" },
  { text: "Texas", value: "TX" },
  { text: "Utah", value: "UT" },
  { text: "Vermont", value: "VT" },
  { text: "Virginia", value: "VA" },
  { text: "Washington", value: "WA" },
  { text: "West Virginia", value: "WV" },
  { text: "Wisconsin", value: "WI" },
  { text: "Wyoming", value: "WY" },
];

const POPULAR_STATES = ["CA", "TX", "FL", "NY", "PA", "IL", "OH"];

export default function StateSelector({ onSelect }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const filteredStates = searchTerm.trim()
    ? US_STATES.filter(
        (state) =>
          state.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
          state.value.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : US_STATES;

  const popularStates = US_STATES.filter((state) =>
    POPULAR_STATES.includes(state.value),
  );
  const displayStates = searchTerm.trim()
    ? filteredStates
    : [
        ...popularStates,
        ...US_STATES.filter((s) => !POPULAR_STATES.includes(s.value)),
      ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (state) => {
    setSearchTerm(state.text);
    setIsOpen(false);
    onSelect({ text: state.text, value: state.value, scores: {} });
  };

  const handleKeyDown = (e) => {
    if (
      !isOpen &&
      (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")
    ) {
      setIsOpen(true);
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < displayStates.length - 1 ? prev + 1 : prev,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        break;
      case "Enter":
        e.preventDefault();
        if (displayStates[highlightedIndex]) {
          handleSelect(displayStates[highlightedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <input
        ref={inputRef}
        type="text"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setIsOpen(true);
          setHighlightedIndex(0);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder="Type to search states..."
        className="w-full p-4 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        aria-label="Select state"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls="state-dropdown"
      />

      {isOpen && (
        <div
          id="state-dropdown"
          role="listbox"
          className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto"
        >
          {!searchTerm.trim() && popularStates.length > 0 && (
            <div className="px-3 py-2 text-xs text-gray-500 bg-gray-50 border-b border-gray-200 font-medium">
              Popular States
            </div>
          )}

          {displayStates.map((state, index) => {
            const isPopular =
              !searchTerm.trim() && POPULAR_STATES.includes(state.value);
            const showDivider =
              !searchTerm.trim() && index === popularStates.length - 1;

            return (
              <div key={state.value}>
                <button
                  role="option"
                  aria-selected={index === highlightedIndex}
                  onClick={() => handleSelect(state)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`w-full text-left px-4 py-3 hover:bg-indigo-50 transition ${
                    index === highlightedIndex ? "bg-indigo-50" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900">{state.text}</span>
                    <span className="text-gray-400 text-sm">{state.value}</span>
                  </div>
                </button>
                {showDivider && (
                  <div className="px-3 py-2 text-xs text-gray-500 bg-gray-50 border-y border-gray-200 font-medium">
                    All States
                  </div>
                )}
              </div>
            );
          })}

          {filteredStates.length === 0 && (
            <div className="px-4 py-8 text-center text-gray-500">
              <p className="mb-1">No states found</p>
              <p className="text-sm">
                Try searching by state name or abbreviation
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
