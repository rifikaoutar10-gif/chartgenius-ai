
import React from 'react';
import { Target, TrendingUp, TrendingDown } from 'lucide-react';
import { Trade } from '../types';

interface TradeStatsProps {
  trades: Trade[];
}

const TradeStats: React.FC<TradeStatsProps> = ({ trades }) => {
  const stats = React.useMemo(() => {
    const finished = trades.filter(t => t.result !== 'PENDING');
    const wins = finished.filter(t => t.result === 'WIN').length;
    const losses = finished.filter(t => t.result === 'LOSS').length;
    const winRate = finished.length > 0 ? (wins / finished.length) * 100 : 0;
    
    return {
      total: trades.length,
      finished: finished.length,
      wins,
      losses,
      winRate: Math.round(winRate)
    };
  }, [trades]);

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="col-span-2 bg-gradient-to-br from-indigo-600 to-indigo-800 p-5 rounded-3xl shadow-lg shadow-indigo-900/20 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-indigo-100/70 uppercase tracking-widest block mb-1">Win Probability</span>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-white">{stats.winRate}%</span>
            <span className="text-xs text-indigo-100/50 font-bold">WR</span>
          </div>
        </div>
        <div className="w-16 h-16 rounded-full border-4 border-white/10 flex items-center justify-center relative">
          <Target className="text-white/40" size={24} />
          {/* Circular progress simulated */}
          <div 
            className="absolute inset-0 rounded-full border-4 border-white border-t-transparent transition-all duration-1000" 
            style={{ transform: `rotate(${stats.winRate * 3.6}deg)` }} 
          />
        </div>
      </div>

      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
          <TrendingUp size={20} />
        </div>
        <div>
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Wins</span>
          <span className="text-lg font-bold text-slate-100">{stats.wins}</span>
        </div>
      </div>

      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
          <TrendingDown size={20} />
        </div>
        <div>
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Losses</span>
          <span className="text-lg font-bold text-slate-100">{stats.losses}</span>
        </div>
      </div>
    </div>
  );
};

export default TradeStats;
