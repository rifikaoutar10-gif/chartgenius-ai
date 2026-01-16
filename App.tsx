
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BookText, TrendingUp, Settings } from 'lucide-react';
import Analyzer from './components/Analyzer';
import Journal from './components/Journal';
import { Trade } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'journal'>('dashboard');
  const [trades, setTrades] = useState<Trade[]>([]);

  // Load trades from local storage on mount
  useEffect(() => {
    const savedTrades = localStorage.getItem('trading_journal_trades');
    if (savedTrades) {
      try {
        setTrades(JSON.parse(savedTrades));
      } catch (e) {
        console.error("Failed to parse saved trades", e);
      }
    }
  }, []);

  // Save trades to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('trading_journal_trades', JSON.stringify(trades));
  }, [trades]);

  const addTrade = (trade: Trade) => {
    setTrades(prev => [trade, ...prev]);
  };

  const deleteTrade = (id: string) => {
    setTrades(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen pb-24 max-w-lg mx-auto bg-slate-950 flex flex-col relative">
      {/* Header */}
      <header className="p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <TrendingUp size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100 italic">ChartGenius</h1>
        </div>
        <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Pro AI Trader</div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        {activeTab === 'dashboard' ? (
          <Analyzer />
        ) : (
          <Journal trades={trades} onAddTrade={addTrade} onDeleteTrade={deleteTrade} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 safe-bottom z-50 max-w-lg mx-auto">
        <div className="flex justify-around items-center h-16">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 w-full ${
              activeTab === 'dashboard' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-400'
            }`}
          >
            <LayoutDashboard size={24} />
            <span className="text-[10px] font-medium uppercase">Analyzer</span>
          </button>
          
          <button
            onClick={() => setActiveTab('journal')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 w-full ${
              activeTab === 'journal' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-400'
            }`}
          >
            <BookText size={24} />
            <span className="text-[10px] font-medium uppercase">Journal</span>
          </button>
        </div>
      </nav>

      {/* Disclaimer Modal / Sticky Footer (Simple Version) */}
      <div className="p-2 text-center text-[10px] text-slate-600 border-t border-slate-900 pb-20">
        NOT FINANCIAL ADVICE. Trading involves significant risk of loss.
      </div>
    </div>
  );
};

export default App;
