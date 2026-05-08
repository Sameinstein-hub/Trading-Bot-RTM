import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface SectorChartProps {
  sectors: { name: string; weight: number }[];
}

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#eab308'];

export default function SectorChart({ sectors }: SectorChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl">
        <p className="text-xs text-white font-medium">{payload[0].name}</p>
        <p className="text-sm font-bold text-indigo-400">{payload[0].value}%</p>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Sector Allocation</h3>

      <div className="flex items-center gap-4">
        <div className="w-40 h-40 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sectors}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={2}
                dataKey="weight"
                nameKey="name"
                strokeWidth={0}
              >
                {sectors.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-1.5">
          {sectors.map((sector, i) => (
            <div key={sector.name} className="flex items-center gap-2">
              <div
                className="h-2 w-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-xs text-gray-400 flex-1 truncate">{sector.name}</span>
              <span className="text-xs font-mono text-gray-300">{sector.weight}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
