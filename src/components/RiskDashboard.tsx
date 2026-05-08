import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield, AlertTriangle } from 'lucide-react';

interface RiskDashboardProps {
  riskMetrics: {
    var95: number;
    var99: number;
    cvar: number;
    beta: number;
    alpha: number;
    informationRatio: number;
    sortinoRatio: number;
    calmarRatio: number;
    maxDrawdown: number;
    dailyVol: number;
    annualizedVol: number;
  };
  factorExposures: { factor: string; exposure: number }[];
  monthlyReturns: { month: string; return: number }[];
}

export default function RiskDashboard({ riskMetrics, factorExposures, monthlyReturns }: RiskDashboardProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className={`text-sm font-bold ${payload[0].value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {payload[0].value >= 0 ? '+' : ''}{payload[0].value}%
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Risk Metrics Grid */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-4 w-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-white">Risk Analytics</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'VaR (95%)', value: `${riskMetrics.var95}%`, color: 'text-amber-400' },
            { label: 'VaR (99%)', value: `${riskMetrics.var99}%`, color: 'text-red-400' },
            { label: 'CVaR', value: `${riskMetrics.cvar}%`, color: 'text-red-400' },
            { label: 'Beta', value: riskMetrics.beta.toString(), color: 'text-emerald-400' },
            { label: 'Alpha (ann.)', value: `${riskMetrics.alpha}%`, color: 'text-emerald-400' },
            { label: 'Info Ratio', value: riskMetrics.informationRatio.toString(), color: 'text-indigo-400' },
            { label: 'Sortino', value: riskMetrics.sortinoRatio.toString(), color: 'text-indigo-400' },
            { label: 'Calmar', value: riskMetrics.calmarRatio.toString(), color: 'text-indigo-400' },
            { label: 'Max DD', value: `${riskMetrics.maxDrawdown}%`, color: 'text-red-400' },
            { label: 'Daily Vol', value: `${riskMetrics.dailyVol}%`, color: 'text-gray-300' },
            { label: 'Ann. Vol', value: `${riskMetrics.annualizedVol}%`, color: 'text-gray-300' },
            { label: 'Risk Status', value: 'NORMAL', color: 'text-emerald-400', isStatus: true },
          ].map((metric) => (
            <div key={metric.label} className="rounded-lg bg-gray-950/50 border border-gray-800 p-2.5">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{metric.label}</p>
              <p className={`text-sm font-bold font-mono mt-0.5 ${metric.color}`}>
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Returns */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Monthly Returns (YTD)</h3>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <AlertTriangle className="h-3 w-3" />
            Simulated
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyReturns} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#1e293b' }}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="return" radius={[3, 3, 0, 0]}>
              {monthlyReturns.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.return >= 0 ? '#10b981' : '#ef4444'}
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Factor Exposures */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Factor Exposures</h3>
        <div className="space-y-2.5">
          {factorExposures.map((factor) => (
            <div key={factor.factor} className="flex items-center gap-3">
              <span className="text-xs text-gray-400 w-20">{factor.factor}</span>
              <div className="flex-1 h-4 bg-gray-800 rounded-full relative overflow-hidden">
                <div className="absolute inset-y-0 left-1/2 w-px bg-gray-600 z-10" />
                {factor.exposure >= 0 ? (
                  <div
                    className="absolute inset-y-0 left-1/2 bg-indigo-500/70 rounded-r-full"
                    style={{ width: `${Math.abs(factor.exposure) * 100}%` }}
                  />
                ) : (
                  <div
                    className="absolute inset-y-0 bg-red-500/70 rounded-l-full"
                    style={{
                      right: '50%',
                      width: `${Math.abs(factor.exposure) * 100}%`,
                    }}
                  />
                )}
              </div>
              <span className={`text-xs font-mono font-medium w-12 text-right ${
                factor.exposure >= 0 ? 'text-indigo-400' : 'text-red-400'
              }`}>
                {factor.exposure >= 0 ? '+' : ''}{factor.exposure}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
