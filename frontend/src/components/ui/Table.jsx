export default function Table({
  columns,
  data,
  renderRow,
}) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border border-gray-200
        shadow-sm
        overflow-hidden
      "
    >
      <div className="overflow-x-auto">

        <table className="w-full">

          {/* Header */}
          <thead className="bg-gray-50 border-b border-gray-200">

            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="
                    px-6 py-4
                    text-left
                    text-sm
                    font-semibold
                    text-gray-500
                    whitespace-nowrap
                  "
                >
                  {col}
                </th>
              ))}
            </tr>

          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-100">

            {data.length > 0 ? (
              data.map((item) => renderRow(item))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="
                    text-center
                    py-10
                    text-gray-400
                  "
                >
                  No data found
                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>
    </div>
  );
}