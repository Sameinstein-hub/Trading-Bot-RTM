import { ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import type { Trade } from '../data/marketData';

interface TradeLogProps {
  trades: Trade[];
}

export default function TradeLog({ trades }: TradeLogProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Live Trade Log</h3>
          <p className="text-xs text-gray-500">Recent algorithmic executions</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="h-3 w-3" />
          Real-time
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-gray-500 font-medium py-2 px-2">Time</th>
              <th className="text-left text-gray-500 font-medium py-2 px-2">Symbol</th>
              <th className="text-left text-gray-500 font-medium py-2 px-2">Side</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Qty</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">Price</th>
              <th className="text-right text-gray-500 font-medium py-2 px-2">P&L</th>
              <th className="text-left text-gray-500 font-medium py-2 px-2 hidden lg:table-cell">Strategy</th>
              <th className="text-center text-gray-500 font-medium py-2 px-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {trades.slice(0, 20).map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
              >
                <td className="py-2 px-2 text-gray-400 font-mono">
                  {new Date(trade.timestamp).toLocaleTimeString()}
                </td>
                <td className="py-2 px-2 font-medium text-white">{trade.symbol}</td>
                <td className="py-2 px-2">
                  <span className={`flex items-center gap-0.5 font-medium ${
                    trade.side === 'BUY' ? 'text-emerald-400' : 'text-red-400'
                  }`}>
                    {trade.side === 'BUY' ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {trade.side}
                  </span>
                </td>
                <td className="py-2 px-2 text-right text-gray-300 font-mono">
                  {trade.quantity.toLocaleString()}
                </td>
                <td className="py-2 px-2 text-right text-gray-300 font-mono">
                  ${trade.price.toFixed(2)}
                </td>
                <td className={`py-2 px-2 text-right font-mono font-medium ${
                  trade.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                </td>
                <td className="py-2 px-2 text-gray-500 hidden lg:table-cell truncate max-w-[140px]">
                  {trade.strategy}
                </td>
                <td className="py-2 px-2 text-center">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                    trade.status === 'FILLED'
                      ? 'bg-emerald-950/50 text-emerald-400'
                      : trade.status === 'PENDING'
                      ? 'bg-amber-950/50 text-amber-400'
                      : 'bg-red-950/50 text-red-400'
                  }`}>
                    {trade.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
