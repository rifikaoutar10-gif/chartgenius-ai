
import React, { useState, useMemo } from 'react';
import { Plus, Filter, Calendar, TrendingDown, Target, History, Trash2, PieChart } from 'lucide-react';
import { Trade } from '../types';
import TradeForm from './TradeForm';
import TradeStats from './TradeStats';

interface JournalProps {
  trades: Trade[];
  onAddTrade: (trade: Trade) => void;
  onDeleteTrade: (id: string) => void;
}

const Journal: React.FC<JournalProps> = ({ trades, onAddTrade, onDeleteTrade }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterPair, setFilterPair] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filteredTrades = useMemo(() => {
    return trades.filter(t => {
      const matchPair = filterPair === '' || t.instrument.toLowerCase().includes(filterPair.toLowerCase());
      const matchDate = filterDate === '' || t.date === filterDate;
      return matchPair && matchDate;
    });
  }, [trades, filterPair, filterDate]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <History className="text-indigo-400" size={24} />
          Trading Journal
        </h2>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 p-2 rounded-full shadow-lg shadow-indigo-900/30 hover:scale-110 active:scale-95 transition-all"
        >
          <Plus className="text-white" size={20} />
        </button>
      </div>

      <TradeStats trades={trades} />

      {/* Filters */}
      <div className="flex gap-2 items-center bg-slate-900/50 p-2 rounded-xl border border-slate-800">
        <div className="relative flex-1">
          <Filter className="absolute left-3 top-2.5 text-slate-500" size={14} />
          <input
            type="text"
            placeholder="Filter Pair"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-3 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            value={filterPair}
            onChange={(e) => setFilterPair(e.target.value)}
          />
        </div>
        <div className="relative flex-1">
          <Calendar className="absolute left-3 top-2.5 text-slate-500" size={14} />
          <input
            type="date"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-3 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
        </div>
      </div>

      {/* Trade List */}
      <div className="space-y-4">
        {filteredTrades.length === 0 ? (
          <div className="text-center py-12 px-6 border-2 border-dashed border-slate-800 rounded-2xl">
            <PieChart className="mx-auto text-slate-700 mb-3" size={40} />
            <p className="text-slate-500 text-sm">No trades found. Start logging your performance!</p>
          </div>
        ) : (
          filteredTrades.map(trade => (
            <div key={trade.id} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm group">
              <div className="p-4 flex items-center justify-between border-b border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${
                    trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {trade.type}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{trade.instrument}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">{trade.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    trade.result === 'WIN' ? 'bg-emerald-500/20 text-emerald-400' : 
                    trade.result === 'LOSS' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {trade.result}
                  </span>
                  <button 
                    onClick={() => onDeleteTrade(trade.id)}
                    className="p-1.5 text-slate-600 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-950/20">
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-600 font-bold uppercase">Entry</span>
                    <span className="text-sm font-mono text-slate-300">{trade.entryPrice}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-600 font-bold uppercase">SL</span>
                    <span className="text-sm font-mono text-rose-500/70">{trade.stopLoss}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-600 font-bold uppercase">TP</span>
                    <span className="text-sm font-mono text-emerald-500/70">{trade.takeProfit}</span>
                  </div>
                </div>
                
                {trade.notes && (
                  <p className="text-xs text-slate-400 line-clamp-2 italic border-t border-slate-800/50 pt-3">
                    &ldquo;{trade.notes}&rdquo;
                  </p>
                )}
                
                {trade.screenshot && (
                  <div className="mt-3 rounded-lg overflow-hidden h-24 border border-slate-800">
                    <img src={trade.screenshot} className="w-full h-full object-cover" alt="Trade Chart" />
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {isFormOpen && (
        <TradeForm 
          onSave={(trade) => {
            onAddTrade(trade);
            setIsFormOpen(false);
          }} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

export default Journal;
