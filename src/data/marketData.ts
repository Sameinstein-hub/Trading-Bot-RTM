// Simulated market data and trading engine inspired by quantitative strategies

export interface Trade {
  id: string;
  timestamp: number;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  pnl: number;
  strategy: string;
  status: 'FILLED' | 'PENDING' | 'CANCELLED';
}

export interface Position {
  symbol: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  allocation: number;
}

export interface StrategyPerformance {
  name: string;
  returnPct: number;
  sharpe: number;
  maxDrawdown: number;
  winRate: number;
  trades: number;
  status: 'ACTIVE' | 'PAUSED' | 'CALIBRATING';
  description: string;
  color: string;
}

export interface EquityCurvePoint {
  date: string;
  portfolio: number;
  benchmark: number;
  drawdown: number;
}

export interface SignalData {
  symbol: string;
  signal: number;
  confidence: number;
  strategy: string;
  action: 'LONG' | 'SHORT' | 'HOLD';
  timeframe: string;
}

const SYMBOLS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA', 'JPM',
  'V', 'JNJ', 'WMT', 'PG', 'UNH', 'HD', 'MA', 'DIS', 'BAC', 'XOM',
  'NFLX', 'CRM', 'AVGO', 'COST', 'TMO', 'PEP', 'ABBV', 'ACN',
  'MRK', 'LLY', 'AMD', 'ORCL'
];

const STRATEGY_NAMES = [
  'Mean Reversion Alpha',
  'Statistical Arbitrage',
  'Momentum Factor',
  'Volatility Surface',
  'Pairs Trading',
  'Market Microstructure',
  'NLP Sentiment',
  'Cross-Asset Momentum'
];

const STRATEGY_COLORS = [
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#f97316', '#eab308'
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

export function generateEquityCurve(): EquityCurvePoint[] {
  const points: EquityCurvePoint[] = [];
  let portfolio = 100;
  let benchmark = 100;
  let peak = 100;

  const startDate = new Date('2019-01-01');

  for (let i = 0; i < 365 * 5; i += 1) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    // Medallion-like returns: very high, consistent
    const dailyReturn = (rand() - 0.42) * 0.8 + 0.04;
    portfolio *= 1 + dailyReturn / 100;

    // S&P 500 benchmark
    const benchReturn = (rand() - 0.48) * 1.2;
    benchmark *= 1 + benchReturn / 100;

    peak = Math.max(peak, portfolio);
    const drawdown = ((portfolio - peak) / peak) * 100;

    if (i % 5 === 0) {
      points.push({
        date: date.toISOString().split('T')[0],
        portfolio: Math.round(portfolio * 100) / 100,
        benchmark: Math.round(benchmark * 100) / 100,
        drawdown: Math.round(drawdown * 100) / 100,
      });
    }
  }

  return points;
}

export function generateStrategies(): StrategyPerformance[] {
  return STRATEGY_NAMES.map((name, i) => ({
    name,
    returnPct: Math.round((25 + rand() * 55) * 100) / 100,
    sharpe: Math.round((1.8 + rand() * 3.5) * 100) / 100,
    maxDrawdown: Math.round((-2 - rand() * 8) * 100) / 100,
    winRate: Math.round((55 + rand() * 20) * 100) / 100,
    trades: Math.round(500 + rand() * 15000),
    status: i < 6 ? 'ACTIVE' : i === 6 ? 'CALIBRATING' : 'PAUSED',
    description: getStrategyDescription(name),
    color: STRATEGY_COLORS[i],
  }));
}

function getStrategyDescription(name: string): string {
  const descriptions: Record<string, string> = {
    'Mean Reversion Alpha': 'Exploits short-term price deviations from statistical equilibrium using Ornstein-Uhlenbeck process modeling.',
    'Statistical Arbitrage': 'Multi-factor cointegration strategy across equity baskets with dynamic hedge ratios.',
    'Momentum Factor': 'Cross-sectional momentum with volatility-adjusted position sizing and regime filters.',
    'Volatility Surface': 'Trades implied vs realized volatility spreads across the term structure.',
    'Pairs Trading': 'Distance-based pairs selection with Kalman filter spread estimation.',
    'Market Microstructure': 'High-frequency order flow imbalance signals with sub-second execution.',
    'NLP Sentiment': 'Natural language processing on news, filings, and social media for alpha generation.',
    'Cross-Asset Momentum': 'Trend following across equities, fixed income, commodities, and FX.',
  };
  return descriptions[name] || '';
}

export function generatePositions(): Position[] {
  const positions: Position[] = [];
  const numPositions = 15 + Math.floor(rand() * 10);

  for (let i = 0; i < numPositions; i++) {
    const symbol = SYMBOLS[i % SYMBOLS.length];
    const avgPrice = 50 + rand() * 400;
    const change = (rand() - 0.45) * 8;
    const currentPrice = avgPrice * (1 + change / 100);
    const quantity = Math.round(100 + rand() * 5000);

    positions.push({
      symbol,
      quantity,
      avgPrice: Math.round(avgPrice * 100) / 100,
      currentPrice: Math.round(currentPrice * 100) / 100,
      pnl: Math.round((currentPrice - avgPrice) * quantity * 100) / 100,
      pnlPercent: Math.round(change * 100) / 100,
      allocation: Math.round((5 + rand() * 12) * 100) / 100,
    });
  }

  return positions.sort((a, b) => Math.abs(b.pnl) - Math.abs(a.pnl));
}

export function generateRecentTrades(): Trade[] {
  const trades: Trade[] = [];
  const now = Date.now();

  for (let i = 0; i < 50; i++) {
    const symbol = SYMBOLS[Math.floor(rand() * SYMBOLS.length)];
    const price = 50 + rand() * 400;
    const side = rand() > 0.5 ? 'BUY' : 'SELL';
    const strategy = STRATEGY_NAMES[Math.floor(rand() * STRATEGY_NAMES.length)];

    trades.push({
      id: `TRD-${100000 + i}`,
      timestamp: now - i * (60000 + rand() * 300000),
      symbol,
      side: side as 'BUY' | 'SELL',
      quantity: Math.round(50 + rand() * 2000),
      price: Math.round(price * 100) / 100,
      pnl: Math.round((rand() - 0.4) * 5000 * 100) / 100,
      strategy,
      status: i < 48 ? 'FILLED' : 'PENDING',
    });
  }

  return trades;
}

export function generateSignals(): SignalData[] {
  return SYMBOLS.slice(0, 20).map((symbol) => {
    const signal = (rand() - 0.5) * 2;
    const confidence = 0.5 + rand() * 0.5;
    const strategy = STRATEGY_NAMES[Math.floor(rand() * STRATEGY_NAMES.length)];
    let action: 'LONG' | 'SHORT' | 'HOLD' = 'HOLD';
    if (signal > 0.3) action = 'LONG';
    else if (signal < -0.3) action = 'SHORT';

    return {
      symbol,
      signal: Math.round(signal * 1000) / 1000,
      confidence: Math.round(confidence * 1000) / 1000,
      strategy,
      action,
      timeframe: ['1m', '5m', '15m', '1h', '4h', '1D'][Math.floor(rand() * 6)],
    };
  });
}

export function generateMonthlyReturns(): { month: string; return: number }[] {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return months.map((month) => ({
    month,
    return: Math.round((rand() - 0.25) * 12 * 100) / 100,
  }));
}

export function generateRiskMetrics() {
  return {
    var95: Math.round((-0.5 - rand() * 1.5) * 100) / 100,
    var99: Math.round((-1 - rand() * 2.5) * 100) / 100,
    cvar: Math.round((-1.5 - rand() * 3) * 100) / 100,
    beta: Math.round((0.05 + rand() * 0.15) * 1000) / 1000,
    alpha: Math.round((15 + rand() * 50) * 100) / 100,
    informationRatio: Math.round((2 + rand() * 3) * 100) / 100,
    sortinoRatio: Math.round((3 + rand() * 5) * 100) / 100,
    calmarRatio: Math.round((4 + rand() * 8) * 100) / 100,
    maxDrawdown: Math.round((-3 - rand() * 7) * 100) / 100,
    avgDailyReturn: Math.round((0.15 + rand() * 0.1) * 1000) / 1000,
    dailyVol: Math.round((0.3 + rand() * 0.5) * 1000) / 1000,
    annualizedReturn: Math.round((55 + rand() * 30) * 100) / 100,
    annualizedVol: Math.round((5 + rand() * 5) * 100) / 100,
    totalReturn: Math.round((2500 + rand() * 2000) * 100) / 100,
    ytdReturn: Math.round((25 + rand() * 40) * 100) / 100,
    aum: Math.round((8 + rand() * 7) * 100) / 100,
  };
}

export function generateSectorAllocation() {
  const sectors = [
    { name: 'Technology', weight: 28 + rand() * 5 },
    { name: 'Healthcare', weight: 15 + rand() * 5 },
    { name: 'Financials', weight: 12 + rand() * 5 },
    { name: 'Consumer', weight: 10 + rand() * 3 },
    { name: 'Energy', weight: 8 + rand() * 3 },
    { name: 'Industrials', weight: 7 + rand() * 3 },
    { name: 'Materials', weight: 5 + rand() * 2 },
    { name: 'Other', weight: 3 + rand() * 2 },
  ];
  const total = sectors.reduce((s, x) => s + x.weight, 0);
  return sectors.map((s) => ({
    ...s,
    weight: Math.round((s.weight / total) * 10000) / 100,
  }));
}

export function generateFactorExposures() {
  return [
    { factor: 'Market', exposure: Math.round((rand() * 0.2 - 0.05) * 100) / 100 },
    { factor: 'Size', exposure: Math.round((rand() * 0.3 - 0.15) * 100) / 100 },
    { factor: 'Value', exposure: Math.round((rand() * 0.25 - 0.1) * 100) / 100 },
    { factor: 'Momentum', exposure: Math.round((rand() * 0.4 + 0.1) * 100) / 100 },
    { factor: 'Volatility', exposure: Math.round((rand() * 0.3 - 0.2) * 100) / 100 },
    { factor: 'Quality', exposure: Math.round((rand() * 0.3 + 0.05) * 100) / 100 },
    { factor: 'Liquidity', exposure: Math.round((rand() * 0.2 - 0.1) * 100) / 100 },
  ];
}

export function generateCorrelationMatrix() {
  const assets = ['SPY', 'QQQ', 'IWM', 'TLT', 'GLD', 'Portfolio'];
  const matrix: number[][] = [];
  for (let i = 0; i < assets.length; i++) {
    matrix[i] = [];
    for (let j = 0; j < assets.length; j++) {
      if (i === j) matrix[i][j] = 1;
      else if (j > i) {
        let corr = rand() * 0.8 - 0.2;
        if (i === assets.length - 1 || j === assets.length - 1) corr = rand() * 0.3 - 0.1;
        matrix[i][j] = Math.round(corr * 100) / 100;
      } else {
        matrix[i][j] = matrix[j][i];
      }
    }
  }
  return { assets, matrix };
}
