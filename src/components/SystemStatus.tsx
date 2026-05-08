import { useState, useEffect } from 'react';
import { Cpu, HardDrive, Gauge, Server, Database, Cloud } from 'lucide-react';

interface SystemMetric {
  label: string;
  value: number;
  max: number;
  unit: string;
  icon: typeof Cpu;
  color: string;
}

export default function SystemStatus() {
  const [metrics, setMetrics] = useState<SystemMetric[]>([
    { label: 'CPU Usage', value: 34, max: 100, unit: '%', icon: Cpu, color: '#6366f1' },
    { label: 'Memory', value: 67, max: 128, unit: 'GB', icon: HardDrive, color: '#8b5cf6' },
    { label: 'Latency', value: 0.3, max: 10, unit: 'ms', icon: Gauge, color: '#10b981' },
    { label: 'GPU Util', value: 82, max: 100, unit: '%', icon: Server, color: '#f59e0b' },
    { label: 'Data Feed', value: 99.99, max: 100, unit: '%', icon: Database, color: '#10b981' },
    { label: 'API Calls', value: 847, max: 1000, unit: '/s', icon: Cloud, color: '#6366f1' },
  ]);

  const [logs] = useState<string[]>([
    '[INFO] Model ensemble recalibration complete - 8 strategies active',
    '[INFO] Risk limits validated - all within parameters',
    '[INFO] Order router connected to 5 execution venues',
    '[INFO] Pairs scanner identified 23 new cointegrated pairs',
    '[INFO] Volatility surface model updated - 847 options contracts',
    '[INFO] Portfolio rebalance executed - 12 adjustments',
    '[WARN] Unusual volume detected in NVDA - monitoring',
    '[INFO] NLP pipeline processed 12,847 news articles',
    '[INFO] Cross-asset momentum signals refreshed',
    '[INFO] Market microstructure model latency: 0.3ms avg',
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => ({
        ...m,
        value: m.label === 'Latency'
          ? Math.round((0.1 + Math.random() * 0.8) * 100) / 100
          : m.label === 'API Calls'
          ? Math.round(700 + Math.random() * 300)
          : Math.round((m.value + (Math.random() - 0.5) * 5) * 100) / 100,
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
      <h3 className="text-sm font-semibold text-white mb-4">System Infrastructure</h3>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const pct = (metric.value / metric.max) * 100;
          return (
            <div key={metric.label} className="rounded-lg bg-gray-950/50 border border-gray-800 p-2.5 text-center">
              <Icon className="h-3.5 w-3.5 mx-auto mb-1" style={{ color: metric.color }} />
              <p className="text-[10px] text-gray-500">{metric.label}</p>
              <p className="text-sm font-bold font-mono text-white">
                {metric.value}{metric.unit}
              </p>
              <div className="mt-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(pct, 100)}%`,
                    backgroundColor: pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : metric.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg bg-gray-950 border border-gray-800 p-3 font-mono text-[11px] max-h-36 overflow-y-auto">
        {logs.map((log, i) => (
          <div key={i} className={`py-0.5 ${
            log.includes('[WARN]')
              ? 'text-amber-400'
              : log.includes('[ERROR]')
              ? 'text-red-400'
              : 'text-gray-500'
          }`}>
            <span className="text-gray-700 mr-2">
              {new Date(Date.now() - (logs.length - i) * 60000).toLocaleTimeString()}
            </span>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
