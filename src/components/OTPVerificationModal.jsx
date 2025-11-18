import { X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function OTPVerificationModal({
  isOpen,
  onClose,
  email,
  onBack,
}) {
  const { signInWithOTP } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleResend = async () => {
    setError(null);
    setLoading(true);

    try {
      const { error } = await signInWithOTP(email);

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError(err.message || "An error occurred resending the link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-white/95 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white border border-gray-100 rounded-2xl shadow-lg max-w-md w-full p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Check your email
          </h2>
          <p className="text-gray-600 text-sm">
            We sent a sign-in link to
            <br />
            <span className="font-medium text-gray-900">{email}</span>
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6 text-center">
          <p className="text-sm text-gray-700 mb-3">
            Click the link in your email to complete sign-up
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>The link expires in 1 hour</span>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Didn't receive the email?{" "}
            <button
              onClick={handleResend}
              disabled={loading}
              className="text-indigo-600 font-semibold hover:underline disabled:opacity-50"
            >
              Send again
            </button>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Check your spam folder if you don't see it
          </p>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="w-full text-center text-sm text-gray-600 hover:text-gray-900 hover:underline mt-4"
          >
            ← Back to sign in options
          </button>
        )}
      </div>
    </div>
  );
}
