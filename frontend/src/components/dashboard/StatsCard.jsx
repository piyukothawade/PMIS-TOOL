export default function StatsCard({
  title,
  value,
  icon,
  color,
  growth,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-1 text-gray-800">
            {value}
          </h2>

          <p className="text-green-500 text-sm mt-2">
            ↑ {growth}% this month
          </p>
        </div>

        <div className={`${color} p-4 rounded-2xl text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}