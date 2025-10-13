export interface Stock {
  id: string;
  symbol: string;
  name: string;
  ltp: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
}

export interface StockAnalysis {
  symbol: string;
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  targetPrice: number;
  currentPrice: number;
  stopLoss: number;
  potentialReturn: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  timeHorizon: string;
  technicalIndicators: {
    rsi: number;
    macd: string;
    movingAverage: string;
  };
  fundamentals: {
    pe: number;
    pbv: number;
    roe: number;
    debtToEquity: number;
  };
  reasons: string[];
  risks: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface UserProfile {
  name: string;
  email: string;
  portfolioValue: number;
  totalReturn: number;
  totalReturnPercent: number;
}
