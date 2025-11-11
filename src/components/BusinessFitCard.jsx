export default function BusinessFitCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition cursor-pointer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-600 mb-1">{title}</div>
          <div className="text-2xl font-bold text-gray-900">{value}</div>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  )
}
