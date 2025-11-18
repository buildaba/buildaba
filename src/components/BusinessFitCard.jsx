export default function BusinessFitCard({ title, value, icon }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:border-accent hover:shadow-sm transition">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500 mb-1">{title}</div>
          <div className="text-lg font-semibold text-gray-900">{value}</div>
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
    </div>
  );
}
