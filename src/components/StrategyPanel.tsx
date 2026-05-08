import { Zap, Pause, RotateCw } from 'lucide-react';
import type { StrategyPerformance } from '../data/marketData';

interface StrategyPanelProps {
  strategies: StrategyPerformance[];
}

export default function StrategyPanel({ strategies }: StrategyPanelProps) {
  const statusConfig = {
    ACTIVE: { icon: Zap, color: 'text-emerald-400', bg: 'bg-emerald-950/50', border: 'border-emerald-800/50' },
    PAUSED: { icon: Pause, color: 'text-amber-400', bg: 'bg-amber-950/50', border: 'border-amber-800/50' },
    CALIBRATING: { icon: RotateCw, color: 'text-blue-400', bg: 'bg-blue-950/50', border: 'border-blue-800/50' },
  };

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Alpha Strategies</h3>
        <p className="text-xs text-gray-500">Active quantitative models and performance</p>
      </div>

      <div className="space-y-3">
        {strategies.map((strategy) => {
          const config = statusConfig[strategy.status];
          const StatusIcon = config.icon;

          return (
            <div
              key={strategy.name}
              className="rounded-lg border border-gray-800 bg-gray-950/50 p-3 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: strategy.color }} />
                  <span className="text-sm font-medium text-white">{strategy.name}</span>
                </div>
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${config.bg} ${config.color} border ${config.border}`}>
                  <StatusIcon className={`h-2.5 w-2.5 ${strategy.status === 'CALIBRATING' ? 'animate-spin' : ''}`} />
                  {strategy.status}
                </div>
              </div>

              <p className="text-[11px] text-gray-500 mb-3 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                {strategy.description}
              </p>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <p className="text-[10px] text-gray-600 uppercase">Return</p>
                  <p className={`text-xs font-bold ${strategy.returnPct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {strategy.returnPct >= 0 ? '+' : ''}{strategy.returnPct}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-600 uppercase">Sharpe</p>
                  <p className="text-xs font-bold text-white">{strategy.sharpe}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-600 uppercase">Win Rate</p>
                  <p className="text-xs font-bold text-white">{strategy.winRate}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-600 uppercase">Trades</p>
                  <p className="text-xs font-bold text-white">{strategy.trades.toLocaleString()}</p>
                </div>
              </div>

              {/* Win rate bar */}
              <div className="mt-2 h-1 rounded-full bg-gray-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${strategy.winRate}%`,
                    backgroundColor: strategy.color,
                    opacity: 0.7,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
