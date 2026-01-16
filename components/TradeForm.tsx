
import React, { useState, useRef } from 'react';
import { X, Camera, Save, PlusCircle } from 'lucide-react';
import { Trade } from '../types';

interface TradeFormProps {
  onSave: (trade: Trade) => void;
  onClose: () => void;
}

const TradeForm: React.FC<TradeFormProps> = ({ onSave, onClose }) => {
  const [instrument, setInstrument] = useState('');
  const [type, setType] = useState<'BUY' | 'SELL'>('BUY');
  const [entryPrice, setEntryPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [result, setResult] = useState<'WIN' | 'LOSS' | 'PENDING'>('PENDING');
  const [notes, setNotes] = useState('');
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trade: Trade = {
      id: Date.now().toString(),
      instrument: instrument.toUpperCase(),
      type,
      entryPrice: Number(entryPrice),
      stopLoss: Number(stopLoss),
      takeProfit: Number(takeProfit),
      result,
      notes,
      screenshot: screenshot || undefined,
      date: new Date().toISOString().split('T')[0]
    };
    onSave(trade);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setScreenshot(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <PlusCircle className="text-indigo-400" size={20} />
            Log New Trade
          </h3>
          <button onClick={onClose} className="p-1.5 text-slate-500 hover:bg-slate-800 rounded-full">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Instrument</label>
              <input
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm focus:ring-1 focus:ring-indigo-500"
                value={instrument}
                onChange={e => setInstrument(e.target.value)}
                placeholder="XAUUSD"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Direction</label>
              <div className="flex bg-slate-950 rounded-xl p-1 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setType('BUY')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${type === 'BUY' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}
                >
                  BUY
                </button>
                <button
                  type="button"
                  onClick={() => setType('SELL')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${type === 'SELL' ? 'bg-rose-600 text-white' : 'text-slate-500'}`}
                >
                  SELL
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Entry</label>
              <input
                type="number" step="any" required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm"
                value={entryPrice}
                onChange={e => setEntryPrice(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Stop Loss</label>
              <input
                type="number" step="any"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm"
                value={stopLoss}
                onChange={e => setStopLoss(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Take Profit</label>
              <input
                type="number" step="any"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm"
                value={takeProfit}
                onChange={e => setTakeProfit(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase">Outcome</label>
            <div className="flex bg-slate-950 rounded-xl p-1 border border-slate-800">
              {['PENDING', 'WIN', 'LOSS'].map(res => (
                <button
                  key={res}
                  type="button"
                  onClick={() => setResult(res as any)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    result === res 
                      ? res === 'WIN' ? 'bg-emerald-600 text-white' : res === 'LOSS' ? 'bg-rose-600 text-white' : 'bg-slate-700 text-white'
                      : 'text-slate-500'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase">Analysis Notes</label>
            <textarea
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm min-h-[80px]"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Why did you take this trade?"
            />
          </div>

          <div 
            onClick={() => fileRef.current?.click()}
            className="w-full bg-slate-950 border-2 border-dashed border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 transition-colors overflow-hidden"
          >
            {screenshot ? (
              <img src={screenshot} alt="Preview" className="h-32 w-full object-contain" />
            ) : (
              <>
                <Camera className="text-slate-600 mb-2" size={20} />
                <span className="text-xs text-slate-500">Attach screenshot (optional)</span>
              </>
            )}
            <input type="file" ref={fileRef} onChange={handleFile} accept="image/*" className="hidden" />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20"
          >
            <Save size={18} />
            Save Trade
          </button>
        </form>
      </div>
    </div>
  );
};

export default TradeForm;
