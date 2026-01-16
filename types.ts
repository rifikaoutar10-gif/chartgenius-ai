
export enum SignalType {
  BUY = 'BUY',
  SELL = 'SELL',
  WAIT = 'WAIT'
}

export enum TrendDirection {
  BULLISH = 'Bullish',
  BEARISH = 'Bearish',
  NEUTRAL = 'Neutral',
  CONSOLIDATION = 'Consolidation'
}

export interface AnalysisResult {
  instrument: string;
  signal: SignalType;
  confidence: number;
  trend: TrendDirection;
  support: string[];
  resistance: string[];
  momentum: string;
  pattern: string;
  explanation: string;
  timestamp: number;
}

export interface Trade {
  id: string;
  instrument: string;
  type: 'BUY' | 'SELL';
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  result: 'WIN' | 'LOSS' | 'PENDING';
  profitAmount?: number;
  notes: string;
  screenshot?: string;
  date: string;
}

export interface TradeStats {
  winRate: number;
  totalTrades: number;
  wins: number;
  losses: number;
  totalProfit: number;
}
