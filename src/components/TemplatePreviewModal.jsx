import { useState } from "react";
import { X, Download, Lock } from "lucide-react";
import { useAccess } from "../hooks/useAccess";
import SignupModal from "./SignupModal";
import UpgradeModal from "./UpgradeModal";
import { templateFormats } from "../data/templates/manifest";

export default function TemplatePreviewModal({ template, onClose }) {
  const { checkAccess } = useAccess();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const access = checkAccess(template);
  const formatInfo = templateFormats[template.format];

  const handleUnlock = () => {
    if (access.action === "signup") {
      setShowSignupModal(true);
    } else if (access.action === "upgrade") {
      setShowUpgradeModal(true);
    } else if (access.action === "download") {
      window.open(
        `/templates/${template.slug}.${template.format.toLowerCase()}`,
        "_blank",
      );
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{formatInfo.icon}</span>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {template.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {formatInfo.label} • {template.fileSize}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded">
                  {template.subcategory}
                </span>
                <span className="px-3 py-1 bg-accent bg-opacity-20 text-gray-900 text-sm font-medium rounded">
                  {template.category.charAt(0).toUpperCase() +
                    template.category.slice(1).replace("-", " ")}
                </span>
              </div>
              <p className="text-gray-700">{template.previewContent}</p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Why BCBAs Need This:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm text-gray-700">
                    {template.valueProp}
                  </span>
                </li>
                {template.estimatedValue && (
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span className="text-sm text-gray-700">
                      <strong>Value: {template.estimatedValue}</strong>
                      {template.estimatedValueNote &&
                        ` ${template.estimatedValueNote}`}
                    </span>
                  </li>
                )}
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-sm text-gray-700">
                    {template.downloadCount?.toLocaleString()} BCBAs already
                    using this
                  </span>
                </li>
              </ul>
            </div>

            {!access.canAccess && (
              <div className="relative mb-6">
                <div className="blur-sm select-none pointer-events-none bg-gray-100 border border-gray-200 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white border-2 border-accent rounded-lg p-4 shadow-lg">
                    <Lock className="w-8 h-8 text-accent mx-auto mb-2" />
                    <p className="text-sm font-semibold text-gray-900">
                      Premium Content
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-gray-500">Works with:</span>
              {template.trackCodes.map((code) => (
                <span
                  key={code}
                  className="px-2 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded"
                >
                  {code}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {template.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {access.canAccess ? (
              <button
                onClick={handleUnlock}
                className="w-full py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Template
              </button>
            ) : (
              <button
                onClick={handleUnlock}
                className="w-full py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition"
              >
                {access.message || "Unlock This Template"}
              </button>
            )}

            <p className="text-center text-xs text-gray-500 mt-3">
              Last updated:{" "}
              {new Date(template.lastUpdated).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {showSignupModal && (
        <SignupModal
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
        />
      )}

      {showUpgradeModal && (
        <UpgradeModal
          isOpen={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
        />
      )}
    </>
  );
}
