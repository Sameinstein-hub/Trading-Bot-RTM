import { Activity, Bell, Brain, Settings, Shield, Wifi, WifiOff } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [connected, setConnected] = useState(true);
  const [time, setTime] = useState(new Date());
  const [marketOpen, setMarketOpen] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      const h = new Date().getUTCHours();
      setMarketOpen(h >= 13 && h < 21); // Approximate NYSE hours in UTC
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const flicker = setInterval(() => {
      if (Math.random() > 0.97) {
        setConnected(false);
        setTimeout(() => setConnected(true), 200);
      }
    }, 3000);
    return () => clearInterval(flicker);
  }, []);

  return (
    <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Brain className="h-8 w-8 text-indigo-400" />
              <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">
                MEDALLION<span className="text-indigo-400">.Q</span>
              </h1>
              <p className="text-[10px] text-gray-500 tracking-widest uppercase">
                Quantitative Trading System
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1 ml-4 px-3 py-1 rounded-full bg-gray-900 border border-gray-800">
            <Activity className="h-3 w-3 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">
              {8} strategies active
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 text-xs text-gray-400">
            <div className="flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${marketOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span>{marketOpen ? 'Market Open' : 'After Hours'}</span>
            </div>
            <span className="text-gray-700">|</span>
            <span className="font-mono">{time.toLocaleTimeString()}</span>
            <span className="text-gray-700">|</span>
            <span className="font-mono">{time.toLocaleDateString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
              <Shield className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
              <Settings className="h-4 w-4" />
            </button>
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium ${
              connected
                ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-800/50'
                : 'bg-red-950/50 text-red-400 border border-red-800/50'
            }`}>
              {connected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
              {connected ? 'Live' : 'Reconnecting'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
