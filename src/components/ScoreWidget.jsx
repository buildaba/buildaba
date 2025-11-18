export default function ScoreWidget({ title, score, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-accent hover:shadow-sm transition">
      <h3 className="text-base font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="flex items-center gap-4 mb-3">
        <div className="text-4xl font-bold text-accent">{score}</div>
        <div className="text-sm text-gray-500">out of 10</div>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
