import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12 sm:mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">BA</span>
              </div>
              <span className="font-bold text-lg">Build ABA</span>
            </div>
            <p className="text-gray-400 text-sm">
              Helping BCBAs transition from employment to independent practice
              with BACB ethics-aligned guidance.
            </p>
          </div>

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
                  to="/quiz/start"
                  className="text-gray-400 hover:text-white transition"
                >
                  Practice Model Assessment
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
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-base">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/ceu-tracker"
                  className="text-gray-400 hover:text-white transition"
                >
                  CEU Tracker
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
            <h3 className="font-semibold mb-4 text-base">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  BACB Ethics Compliance
                </a>
              </li>
            </ul>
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
