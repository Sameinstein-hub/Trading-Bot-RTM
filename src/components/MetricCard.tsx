import { type ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change?: number;
  subtitle?: string;
  icon?: ReactNode;
  highlight?: boolean;
}

export default function MetricCard({ title, value, change, subtitle, icon, highlight }: MetricCardProps) {
  return (
    <div className={`rounded-xl border p-4 transition-all hover:border-gray-700 ${
      highlight
        ? 'bg-gradient-to-br from-indigo-950/50 to-purple-950/30 border-indigo-800/40'
        : 'bg-gray-900/50 border-gray-800'
    }`}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-medium ${
              change >= 0 ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {change >= 0 ? '+' : ''}{change}%
              {subtitle && <span className="text-gray-500 ml-1">{subtitle}</span>}
            </div>
          )}
          {!change && subtitle && (
            <p className="text-xs text-gray-500">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="p-2 rounded-lg bg-gray-800/50">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
