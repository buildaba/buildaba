import { CheckCircle2 } from "lucide-react";

export default function PreviewRow({ children }) {
  return (
    <div className="p-3 rounded border border-gray-200 bg-white">
      <div className="flex items-start gap-2">
        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
        <span className="text-sm text-gray-700 flex-1">{children}</span>
      </div>
    </div>
  );
}
