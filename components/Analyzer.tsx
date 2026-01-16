
import React, { useState, useRef } from 'react';
import { Upload, Search, BarChart3, AlertCircle, RefreshCw, Loader2, ArrowRightCircle } from 'lucide-react';
import { analyzeChart } from '../services/geminiService';
import { AnalysisResult, SignalType } from '../types';

const Analyzer: React.FC = () => {
  const [instrument, setInstrument] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!instrument || !selectedImage) {
      setError("Please provide an instrument name and a screenshot.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analysis = await analyzeChart(instrument, selectedImage);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please try again with a clearer chart image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSignalColor = (signal: SignalType) => {
    switch (signal) {
      case SignalType.BUY: return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case SignalType.SELL: return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case SignalType.WAIT: return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <BarChart3 className="text-indigo-400" size={24} />
          Market Analyzer
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Upload a screenshot of any chart. Our AI detects support, resistance, and price patterns to suggest a directional bias.
        </p>
      </div>

      <div className="space-y-4 bg-slate-900/30 p-4 rounded-2xl border border-slate-800">
        <div className="relative">
          <input
            type="text"
            placeholder="Instrument (e.g., EURUSD, BTCUSD)"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-200"
            value={instrument}
            onChange={(e) => setInstrument(e.target.value.toUpperCase())}
          />
          <Search className="absolute left-4 top-3.5 text-slate-500" size={18} />
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`relative aspect-video rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all ${
            selectedImage ? 'border-slate-800' : 'border-slate-800 hover:border-indigo-500/50 bg-slate-950'
          }`}
        >
          {selectedImage ? (
            <img src={selectedImage} alt="Chart preview" className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 p-6 text-center">
              <div className="bg-slate-900 p-3 rounded-full">
                <Upload className="text-slate-400" size={24} />
              </div>
              <span className="text-sm font-medium text-slate-300">Tap to upload chart screenshot</span>
              <span className="text-xs text-slate-500">Supports PNG, JPG</span>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        <button
          onClick={startAnalysis}
          disabled={isAnalyzing || !instrument || !selectedImage}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-900/20"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Analyzing Market...
            </>
          ) : (
            <>
              <RefreshCw size={20} />
              Generate Signal
            </>
          )}
        </button>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-sm">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Signal Result</span>
              <h3 className="text-lg font-bold text-slate-100">{result.instrument} Analysis</h3>
            </div>
            <div className={`px-4 py-1.5 rounded-full border text-sm font-black tracking-tighter ${getSignalColor(result.signal)}`}>
              {result.signal}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/50">
              <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Trend</span>
              <span className="text-sm font-medium text-slate-300 capitalize">{result.trend}</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/50">
              <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Pattern</span>
              <span className="text-sm font-medium text-slate-300">{result.pattern}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Market Context</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-start text-sm">
                <span className="text-slate-500">Resistance:</span>
                <span className="text-slate-300 font-mono">{result.resistance.join(', ') || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-start text-sm">
                <span className="text-slate-500">Support:</span>
                <span className="text-slate-300 font-mono">{result.support.join(', ') || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Momentum:</span>
                <span className="text-slate-300">{result.momentum}</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-950/50 rounded-xl border border-indigo-500/10">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <ArrowRightCircle size={14} />
              Reasoning
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed italic">
              "{result.explanation}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
