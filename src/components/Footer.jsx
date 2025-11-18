import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-gray-900 text-white mt-12 sm:mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <Link to="/" className="inline-block mb-4">
            <img
              src="/assets/build-aba-logo.png"
              alt="Build ABA"
              className="h-8 w-auto"
            />
          </Link>
          <p className="text-gray-400 text-sm max-w-sm">
            Helping BCBAs transition from employment to independent practice
            with BACB ethics-aligned guidance.
          </p>
        </div>

        <div className="hidden md:grid md:grid-cols-5 gap-6">
          <div>
            <h3 className="font-semibold mb-4 text-base">Platform</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/tracks"
                  className="text-gray-400 hover:text-white transition"
                >
                  Practice Models
                </Link>
              </li>
              <li>
                <Link
                  to="/templates"
                  className="text-gray-400 hover:text-white transition"
                >
                  Templates
                </Link>
              </li>
              <li>
                <Link
                  to="/tools"
                  className="text-gray-400 hover:text-white transition"
                >
                  Tools
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-base">Get Started</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/quiz/start"
                  className="inline-block px-4 py-2 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded transition text-sm"
                >
                  Start Free Assessment
                </Link>
              </li>
              <li>
                <Link
                  to="/how-it-works"
                  className="text-gray-400 hover:text-white transition"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-gray-400 hover:text-white transition"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/frequently-asked-questions"
                  className="text-gray-400 hover:text-white transition"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-base">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/affiliate-program"
                  className="text-gray-400 hover:text-white transition"
                >
                  Affiliate Program
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  Chat with Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-base">Connect</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://www.instagram.com/buildaba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/buildaba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/buildaba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-base">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-gray-400 hover:text-white transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-service"
                  className="text-gray-400 hover:text-white transition"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/bacb-ethics"
                  className="text-gray-400 hover:text-white transition"
                >
                  BACB Ethics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:hidden space-y-3">
          <div className="border-b border-gray-800">
            <button
              onClick={() => toggleSection("platform")}
              className="w-full flex items-center justify-between py-3 text-left"
              aria-expanded={openSection === "platform"}
            >
              <h3 className="font-semibold text-base">Platform</h3>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "platform" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "platform" && (
              <ul className="space-y-3 text-sm pb-3">
                <li>
                  <Link
                    to="/tracks"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Practice Models
                  </Link>
                </li>
                <li>
                  <Link
                    to="/templates"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Templates
                  </Link>
                </li>
                <li>
                  <Link
                    to="/tools"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Tools
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-gray-800">
            <button
              onClick={() => toggleSection("get-started")}
              className="w-full flex items-center justify-between py-3 text-left"
              aria-expanded={openSection === "get-started"}
            >
              <h3 className="font-semibold text-base">Get Started</h3>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "get-started" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "get-started" && (
              <ul className="space-y-3 text-sm pb-3">
                <li>
                  <Link
                    to="/quiz/start"
                    className="inline-block px-4 py-2 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded transition text-sm"
                  >
                    Start Free Assessment
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="text-gray-400 hover:text-white transition"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pricing"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    to="/frequently-asked-questions"
                    className="text-gray-400 hover:text-white transition"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-gray-800">
            <button
              onClick={() => toggleSection("company")}
              className="w-full flex items-center justify-between py-3 text-left"
              aria-expanded={openSection === "company"}
            >
              <h3 className="font-semibold text-base">Company</h3>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "company" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "company" && (
              <ul className="space-y-3 text-sm pb-3">
                <li>
                  <Link
                    to="/about"
                    className="text-gray-400 hover:text-white transition"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/affiliate-program"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Affiliate Program
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Chat with Us
                  </a>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-gray-800">
            <button
              onClick={() => toggleSection("connect")}
              className="w-full flex items-center justify-between py-3 text-left"
              aria-expanded={openSection === "connect"}
            >
              <h3 className="font-semibold text-base">Connect</h3>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "connect" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "connect" && (
              <ul className="space-y-3 text-sm pb-3">
                <li>
                  <a
                    href="https://www.instagram.com/buildaba/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition flex items-center gap-2"
                  >
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/buildaba"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition flex items-center gap-2"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/buildaba/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition flex items-center gap-2"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </li>
              </ul>
            )}
          </div>

          <div className="border-b border-gray-800">
            <button
              onClick={() => toggleSection("legal")}
              className="w-full flex items-center justify-between py-3 text-left"
              aria-expanded={openSection === "legal"}
            >
              <h3 className="font-semibold text-base">Legal</h3>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openSection === "legal" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "legal" && (
              <ul className="space-y-3 text-sm pb-3">
                <li>
                  <Link
                    to="/privacy-policy"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-of-service"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    to="/bacb-ethics"
                    className="text-gray-400 hover:text-white transition"
                  >
                    BACB Ethics
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-gray-400 text-center">
          <p>
            &copy; 2025 Build ABA. All rights reserved. Not affiliated with the
            BACB.
          </p>
        </div>
      </div>
    </footer>
  );
}
