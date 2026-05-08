import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import type { SignalData } from '../data/marketData';

interface SignalHeatmapProps {
  signals: SignalData[];
}

export default function SignalHeatmap({ signals }: SignalHeatmapProps) {
  const getSignalColor = (signal: number) => {
    if (signal > 0.5) return 'bg-emerald-500/30 border-emerald-500/40 text-emerald-300';
    if (signal > 0.2) return 'bg-emerald-900/30 border-emerald-800/40 text-emerald-400';
    if (signal > -0.2) return 'bg-gray-800/50 border-gray-700 text-gray-400';
    if (signal > -0.5) return 'bg-red-900/30 border-red-800/40 text-red-400';
    return 'bg-red-500/30 border-red-500/40 text-red-300';
  };

  const getConfidenceWidth = (confidence: number) => {
    return `${Math.round(confidence * 100)}%`;
  };

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Signal Matrix</h3>
          <p className="text-xs text-gray-500">Real-time model predictions & confidence</p>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-gray-500">
          <div className="flex items-center gap-1">
            <div className="h-2 w-4 rounded bg-emerald-500/50" />
            Long
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-4 rounded bg-gray-700" />
            Neutral
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-4 rounded bg-red-500/50" />
            Short
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
        {signals.map((signal) => (
          <div
            key={signal.symbol}
            className={`rounded-lg border p-2.5 transition-all hover:scale-105 cursor-default ${getSignalColor(signal.signal)}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold">{signal.symbol}</span>
              {signal.action === 'LONG' ? (
                <ArrowUp className="h-3 w-3 text-emerald-400" />
              ) : signal.action === 'SHORT' ? (
                <ArrowDown className="h-3 w-3 text-red-400" />
              ) : (
                <Minus className="h-3 w-3 text-gray-500" />
              )}
            </div>
            <div className="text-[10px] text-gray-500 mb-1">{signal.timeframe}</div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono">
                {signal.signal > 0 ? '+' : ''}{signal.signal.toFixed(3)}
              </span>
              <span className="text-[10px] font-mono text-gray-500">
                {(signal.confidence * 100).toFixed(0)}%
              </span>
            </div>
            <div className="mt-1.5 h-0.5 bg-gray-700/50 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-current opacity-50"
                style={{ width: getConfidenceWidth(signal.confidence) }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
