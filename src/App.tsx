import { useState, useMemo } from 'react';
import {
  BarChart3, LineChart, Shield, Crosshair, Server, LayoutDashboard,
  Layers, PieChart,
} from 'lucide-react';
import Header from './components/Header';
import LiveTicker from './components/LiveTicker';
import MetricCard from './components/MetricCard';
import EquityChart from './components/EquityChart';
import DrawdownChart from './components/DrawdownChart';
import StrategyPanel from './components/StrategyPanel';
import TradeLog from './components/TradeLog';
import PositionsTable from './components/PositionsTable';
import RiskDashboard from './components/RiskDashboard';
import SignalHeatmap from './components/SignalHeatmap';
import SectorChart from './components/SectorChart';
import CorrelationMatrix from './components/CorrelationMatrix';
import SystemStatus from './components/SystemStatus';
import {
  generateEquityCurve,
  generateStrategies,
  generatePositions,
  generateRecentTrades,
  generateSignals,
  generateMonthlyReturns,
  generateRiskMetrics,
  generateSectorAllocation,
  generateFactorExposures,
  generateCorrelationMatrix,
} from './data/marketData';

type TabId = 'overview' | 'strategies' | 'positions' | 'risk' | 'signals' | 'system';

const TABS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'strategies', label: 'Strategies', icon: Layers },
  { id: 'positions', label: 'Positions', icon: BarChart3 },
  { id: 'risk', label: 'Risk', icon: Shield },
  { id: 'signals', label: 'Signals', icon: Crosshair },
  { id: 'system', label: 'System', icon: Server },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const data = useMemo(() => ({
    equityCurve: generateEquityCurve(),
    strategies: generateStrategies(),
    positions: generatePositions(),
    trades: generateRecentTrades(),
    signals: generateSignals(),
    monthlyReturns: generateMonthlyReturns(),
    riskMetrics: generateRiskMetrics(),
    sectors: generateSectorAllocation(),
    factorExposures: generateFactorExposures(),
    correlationMatrix: generateCorrelationMatrix(),
  }), []);

  const totalPnl = data.positions.reduce((sum, p) => sum + p.pnl, 0);
  const totalTrades = data.trades.length;
  const winningTrades = data.trades.filter(t => t.pnl > 0).length;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Header />
      <LiveTicker />

      {/* Navigation Tabs */}
      <div className="border-b border-gray-800 bg-gray-950/80 sticky top-0 z-40 backdrop-blur-sm">
        <div className="flex items-center gap-1 px-4 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-400'
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-4">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              <MetricCard
                title="Total Return"
                value={`${data.riskMetrics.totalReturn}%`}
                change={data.riskMetrics.ytdReturn}
                subtitle="YTD"
                icon={<LineChart className="h-4 w-4 text-indigo-400" />}
                highlight
              />
              <MetricCard
                title="AUM"
                value={`$${data.riskMetrics.aum}B`}
                subtitle="Under management"
                icon={<PieChart className="h-4 w-4 text-purple-400" />}
              />
              <MetricCard
                title="Sharpe Ratio"
                value={data.strategies[0].sharpe.toString()}
                subtitle="Risk-adjusted"
                icon={<BarChart3 className="h-4 w-4 text-emerald-400" />}
              />
              <MetricCard
                title="Open P&L"
                value={`$${(totalPnl / 1000).toFixed(1)}K`}
                change={totalPnl > 0 ? 2.4 : -1.2}
                icon={<LineChart className="h-4 w-4 text-emerald-400" />}
              />
              <MetricCard
                title="Win Rate"
                value={`${Math.round((winningTrades / totalTrades) * 100)}%`}
                subtitle={`${winningTrades}/${totalTrades} trades`}
                icon={<Crosshair className="h-4 w-4 text-amber-400" />}
              />
              <MetricCard
                title="Max Drawdown"
                value={`${data.riskMetrics.maxDrawdown}%`}
                subtitle="Historical peak"
                icon={<Shield className="h-4 w-4 text-red-400" />}
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <EquityChart data={data.equityCurve} />
              </div>
              <div className="space-y-4">
                <SectorChart sectors={data.sectors} />
                <DrawdownChart data={data.equityCurve} />
              </div>
            </div>

            {/* Trade Log & Signals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TradeLog trades={data.trades} />
              <SignalHeatmap signals={data.signals} />
            </div>

            {/* System Status */}
            <SystemStatus />
          </>
        )}

        {/* Strategies Tab */}
        {activeTab === 'strategies' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <StrategyPanel strategies={data.strategies.slice(0, 4)} />
            <StrategyPanel strategies={data.strategies.slice(4)} />
          </div>
        )}

        {/* Positions Tab */}
        {activeTab === 'positions' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <MetricCard
                title="Total Positions"
                value={data.positions.length.toString()}
                subtitle="Across all strategies"
              />
              <MetricCard
                title="Long Positions"
                value={data.positions.filter(p => p.quantity > 0).length.toString()}
                subtitle="Net long exposure"
              />
              <MetricCard
                title="Unrealized P&L"
                value={`$${(totalPnl / 1000).toFixed(1)}K`}
                change={totalPnl > 0 ? 2.4 : -1.2}
              />
              <MetricCard
                title="Winning %"
                value={`${Math.round((data.positions.filter(p => p.pnl > 0).length / data.positions.length) * 100)}%`}
                subtitle="Of open positions"
              />
            </div>
            <PositionsTable positions={data.positions} />
            <TradeLog trades={data.trades} />
          </div>
        )}

        {/* Risk Tab */}
        {activeTab === 'risk' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <RiskDashboard
              riskMetrics={data.riskMetrics}
              factorExposures={data.factorExposures}
              monthlyReturns={data.monthlyReturns}
            />
            <div className="space-y-4">
              <DrawdownChart data={data.equityCurve} />
              <CorrelationMatrix data={data.correlationMatrix} />
              <SectorChart sectors={data.sectors} />
            </div>
          </div>
        )}

        {/* Signals Tab */}
        {activeTab === 'signals' && (
          <div className="space-y-4">
            <SignalHeatmap signals={data.signals} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <EquityChart data={data.equityCurve} />
              <StrategyPanel strategies={data.strategies.slice(0, 4)} />
            </div>
          </div>
        )}

        {/* System Tab */}
        {activeTab === 'system' && (
          <div className="space-y-4">
            <SystemStatus />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <CorrelationMatrix data={data.correlationMatrix} />
              <div className="space-y-4">
                <SectorChart sectors={data.sectors} />
                <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                  <h3 className="text-sm font-semibold text-white mb-4">Execution Venues</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'NYSE ARCA', latency: '0.12ms', fill: 35, status: 'Connected' },
                      { name: 'NASDAQ', latency: '0.08ms', fill: 28, status: 'Connected' },
                      { name: 'BATS/EDGX', latency: '0.15ms', fill: 18, status: 'Connected' },
                      { name: 'IEX', latency: '0.35ms', fill: 12, status: 'Connected' },
                      { name: 'Dark Pool A', latency: '0.22ms', fill: 7, status: 'Connected' },
                    ].map((venue) => (
                      <div key={venue.name} className="flex items-center gap-3 rounded-lg bg-gray-950/50 border border-gray-800 p-2.5">
                        <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-medium text-white flex-1">{venue.name}</span>
                        <span className="text-[10px] text-gray-500 font-mono">{venue.latency}</span>
                        <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{ width: `${venue.fill}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-gray-500">{venue.fill}%</span>
                        <span className="text-[10px] text-emerald-400 font-medium">{venue.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-6 border-t border-gray-800 mt-8">
          <p className="text-xs text-gray-600">
            MEDALLION.Q — Quantitative Trading System • Simulated Environment •
            Not financial advice • All data is generated for demonstration purposes
          </p>
          <p className="text-[10px] text-gray-700 mt-1">
            Inspired by Renaissance Technologies' systematic approach to markets
          </p>
        </footer>
      </main>
    </div>
  );
}
