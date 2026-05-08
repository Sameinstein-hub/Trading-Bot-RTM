import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
}

const INITIAL_TICKERS: TickerItem[] = [
  { symbol: 'SPY', price: 542.87, change: 0.34 },
  { symbol: 'QQQ', price: 478.23, change: 0.67 },
  { symbol: 'IWM', price: 213.45, change: -0.21 },
  { symbol: 'VIX', price: 14.32, change: -2.15 },
  { symbol: 'TLT', price: 98.76, change: 0.12 },
  { symbol: 'GLD', price: 187.34, change: 0.45 },
  { symbol: 'BTC-USD', price: 67432.10, change: 1.23 },
  { symbol: 'EUR/USD', price: 1.0876, change: -0.08 },
  { symbol: 'US10Y', price: 4.23, change: 0.02 },
  { symbol: 'CRUDE', price: 78.45, change: -0.56 },
];

export default function LiveTicker() {
  const [tickers, setTickers] = useState(INITIAL_TICKERS);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(t => ({
        ...t,
        price: Math.round((t.price * (1 + (Math.random() - 0.5) * 0.002)) * 100) / 100,
        change: Math.round((t.change + (Math.random() - 0.5) * 0.1) * 100) / 100,
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border-b border-gray-800 bg-gray-950/60 overflow-hidden">
      <div className="flex items-center animate-scroll-left">
        {[...tickers, ...tickers].map((ticker, i) => (
          <div
            key={`${ticker.symbol}-${i}`}
            className="flex items-center gap-2 px-4 py-1.5 border-r border-gray-800/50 flex-shrink-0"
          >
            <span className="text-xs font-medium text-gray-400">{ticker.symbol}</span>
            <span className="text-xs font-mono text-white">
              {ticker.symbol === 'EUR/USD'
                ? ticker.price.toFixed(4)
                : ticker.symbol === 'BTC-USD'
                ? ticker.price.toLocaleString(undefined, { maximumFractionDigits: 0 })
                : ticker.price.toFixed(2)}
            </span>
            <span className={`flex items-center gap-0.5 text-[10px] font-medium ${
              ticker.change >= 0 ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {ticker.change >= 0 ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
              {ticker.change >= 0 ? '+' : ''}{ticker.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
