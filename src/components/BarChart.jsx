const data = [
  { month: 'Jan', value: 65 },
  { month: 'Feb', value: 78 },
  { month: 'Mar', value: 55 },
  { month: 'Apr', value: 91 },
  { month: 'May', value: 83 },
  { month: 'Jun', value: 72 },
  { month: 'Jul', value: 95 },
  { month: 'Aug', value: 88 },
]

const maxValue = Math.max(...data.map((d) => d.value))

export default function BarChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Revenue Overview</h3>
          <p className="text-sm text-gray-400 mt-0.5">Monthly revenue for 2024</p>
        </div>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none focus:ring-2 focus:ring-indigo-500">
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>

      {/* Chart */}
      <div className="flex items-end gap-3 h-48">
        {data.map((item) => (
          <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="relative w-full flex items-end justify-center" style={{ height: '160px' }}>
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                ${item.value}k
              </div>
              <div
                className="w-full bg-indigo-500 rounded-t-md group-hover:bg-indigo-400 transition-colors"
                style={{ height: `${(item.value / maxValue) * 160}px` }}
              />
            </div>
            <span className="text-xs text-gray-400">{item.month}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-indigo-500" />
          <span className="text-xs text-gray-500">Revenue (USD)</span>
        </div>
        <span className="text-xs text-gray-400 ml-auto">Hover bars for details</span>
      </div>
    </div>
  )
}
