import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Position } from '../data/marketData';

interface PositionsTableProps {
  positions: Position[];
}

export default function PositionsTable({ positions }: PositionsTableProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Open Positions</h3>
          <p className="text-xs text-gray-500">{positions.length} active positions across strategies</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-gray-400">
              {positions.filter(p => p.pnl >= 0).length} winning
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-red-400" />
            <span className="text-gray-400">
              {positions.filter(p => p.pnl < 0).length} losing
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-gray-500 font-medium py-2 px-2">Symbol</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Qty</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Avg Price</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Current</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">P&L</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">P&L %</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Alloc</th>
            </tr>
          </thead>
          <tbody>
            {positions.slice(0, 15).map((pos) => (
              <tr
                key={pos.symbol}
                className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
              >
                <td className="py-2 px-2 font-medium text-white">{pos.symbol}</td>
                <td className="py-2 px-2 text-right text-gray-300 font-mono">
                  {pos.quantity.toLocaleString()}
                </td>
                <td className="py-2 px-2 text-right text-gray-300 font-mono">
                  ${pos.avgPrice.toFixed(2)}
                </td>
                <td className="py-2 px-2 text-right text-gray-300 font-mono">
                  ${pos.currentPrice.toFixed(2)}
                </td>
                <td className={`py-2 px-2 text-right font-mono font-medium ${
                  pos.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  <span className="flex items-center justify-end gap-0.5">
                    {pos.pnl >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {pos.pnl >= 0 ? '+' : ''}${Math.abs(pos.pnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </td>
                <td className={`py-2 px-2 text-right font-mono font-medium ${
                  pos.pnlPercent >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {pos.pnlPercent >= 0 ? '+' : ''}{pos.pnlPercent}%
                </td>
                <td className="py-2 px-2 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-12 h-1.5 rounded-full bg-gray-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{ width: `${Math.min(pos.allocation * 6, 100)}%` }}
                      />
                    </div>
                    <span className="text-gray-400 font-mono w-10 text-right">{pos.allocation}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
