interface CorrelationMatrixProps {
  data: {
    assets: string[];
    matrix: number[][];
  };
}

export default function CorrelationMatrix({ data }: CorrelationMatrixProps) {
  const getColor = (value: number) => {
    if (value === 1) return 'bg-indigo-600';
    if (value > 0.6) return 'bg-indigo-500/70';
    if (value > 0.3) return 'bg-indigo-400/40';
    if (value > 0) return 'bg-indigo-300/20';
    if (value > -0.3) return 'bg-red-300/20';
    if (value > -0.6) return 'bg-red-400/40';
    return 'bg-red-500/70';
  };

  const getTextColor = (value: number) => {
    if (Math.abs(value) > 0.5) return 'text-white';
    return 'text-gray-400';
  };

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Correlation Matrix</h3>
        <p className="text-xs text-gray-500">Portfolio vs major asset classes</p>
      </div>

      <div className="overflow-x-auto">
        <table className="text-xs">
          <thead>
            <tr>
              <th className="p-1.5" />
              {data.assets.map((asset) => (
                <th key={asset} className="p-1.5 text-gray-400 font-medium text-center min-w-[48px]">
                  {asset}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.assets.map((asset, i) => (
              <tr key={asset}>
                <td className="p-1.5 text-gray-400 font-medium">{asset}</td>
                {data.matrix[i].map((value, j) => (
                  <td key={j} className="p-1">
                    <div
                      className={`flex items-center justify-center h-9 w-full rounded ${getColor(value)} ${getTextColor(value)} font-mono text-[10px] font-medium transition-all hover:scale-110`}
                    >
                      {value.toFixed(2)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-1 mt-3">
        <span className="text-[10px] text-gray-500">-1.0</span>
        <div className="flex h-2 rounded-full overflow-hidden">
          <div className="w-6 bg-red-500/70" />
          <div className="w-6 bg-red-400/40" />
          <div className="w-6 bg-red-300/20" />
          <div className="w-6 bg-gray-800" />
          <div className="w-6 bg-indigo-300/20" />
          <div className="w-6 bg-indigo-400/40" />
          <div className="w-6 bg-indigo-500/70" />
        </div>
        <span className="text-[10px] text-gray-500">+1.0</span>
      </div>
    </div>
  );
}
