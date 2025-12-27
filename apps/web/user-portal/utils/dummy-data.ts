// Dummy data for the AI Intraday Trading Application

export const NIFTY_50_STOCKS = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2456.75, change: 1.24, sector: "Energy" },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 3892.4, change: -0.56, sector: "IT" },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1678.9, change: 0.89, sector: "Banking" },
  { symbol: "INFY", name: "Infosys", price: 1523.65, change: 2.15, sector: "IT" },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1045.3, change: -0.32, sector: "Banking" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", price: 2567.8, change: 0.45, sector: "FMCG" },
  { symbol: "ITC", name: "ITC Limited", price: 456.25, change: 1.78, sector: "FMCG" },
  { symbol: "SBIN", name: "State Bank of India", price: 628.4, change: -1.12, sector: "Banking" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1234.55, change: 0.67, sector: "Telecom" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", price: 1789.2, change: 1.45, sector: "Banking" },
  { symbol: "LT", name: "Larsen & Toubro", price: 3245.6, change: -0.78, sector: "Infrastructure" },
  { symbol: "AXISBANK", name: "Axis Bank", price: 1123.45, change: 0.92, sector: "Banking" },
  { symbol: "WIPRO", name: "Wipro", price: 456.8, change: -1.34, sector: "IT" },
  { symbol: "ASIANPAINT", name: "Asian Paints", price: 2890.15, change: 0.23, sector: "Paints" },
  { symbol: "MARUTI", name: "Maruti Suzuki", price: 10567.3, change: 1.56, sector: "Auto" },
  { symbol: "HCLTECH", name: "HCL Technologies", price: 1345.7, change: 0.89, sector: "IT" },
  { symbol: "SUNPHARMA", name: "Sun Pharma", price: 1156.9, change: -0.45, sector: "Pharma" },
  { symbol: "TITAN", name: "Titan Company", price: 3234.5, change: 2.34, sector: "Consumer" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", price: 6789.2, change: -0.67, sector: "Finance" },
  { symbol: "TATAMOTORS", name: "Tata Motors", price: 789.45, change: 3.21, sector: "Auto" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement", price: 8234.6, change: 0.56, sector: "Cement" },
  { symbol: "NESTLEIND", name: "Nestle India", price: 24567.8, change: -0.23, sector: "FMCG" },
  { symbol: "POWERGRID", name: "Power Grid Corp", price: 278.9, change: 1.12, sector: "Power" },
  { symbol: "NTPC", name: "NTPC Limited", price: 345.6, change: 0.78, sector: "Power" },
  { symbol: "ONGC", name: "ONGC", price: 234.5, change: -0.89, sector: "Energy" },
  { symbol: "TECHM", name: "Tech Mahindra", price: 1234.8, change: 1.45, sector: "IT" },
  { symbol: "TATASTEEL", name: "Tata Steel", price: 134.25, change: -2.34, sector: "Steel" },
  { symbol: "JSWSTEEL", name: "JSW Steel", price: 789.6, change: 0.67, sector: "Steel" },
  { symbol: "INDUSINDBK", name: "IndusInd Bank", price: 1456.3, change: -0.45, sector: "Banking" },
  { symbol: "COALINDIA", name: "Coal India", price: 389.7, change: 1.23, sector: "Mining" },
  { symbol: "DRREDDY", name: "Dr. Reddy's Labs", price: 5678.9, change: 0.34, sector: "Pharma" },
  { symbol: "CIPLA", name: "Cipla", price: 1234.5, change: -0.56, sector: "Pharma" },
  { symbol: "EICHERMOT", name: "Eicher Motors", price: 4567.8, change: 1.89, sector: "Auto" },
  { symbol: "BPCL", name: "BPCL", price: 567.3, change: 0.45, sector: "Energy" },
  { symbol: "GRASIM", name: "Grasim Industries", price: 2345.6, change: -0.78, sector: "Diversified" },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals", price: 5678.9, change: 2.12, sector: "Healthcare" },
  { symbol: "ADANIPORTS", name: "Adani Ports", price: 1234.5, change: -1.23, sector: "Infrastructure" },
  { symbol: "BRITANNIA", name: "Britannia Industries", price: 4890.3, change: 0.56, sector: "FMCG" },
  { symbol: "DIVISLAB", name: "Divi's Laboratories", price: 3567.8, change: 1.34, sector: "Pharma" },
  { symbol: "SBILIFE", name: "SBI Life Insurance", price: 1456.7, change: -0.89, sector: "Insurance" },
  { symbol: "HEROMOTOCO", name: "Hero MotoCorp", price: 4234.5, change: 0.67, sector: "Auto" },
  { symbol: "BAJAJFINSV", name: "Bajaj Finserv", price: 1567.8, change: 1.12, sector: "Finance" },
  { symbol: "TATACONSUM", name: "Tata Consumer", price: 1089.4, change: -0.34, sector: "FMCG" },
  { symbol: "M&M", name: "Mahindra & Mahindra", price: 1678.9, change: 2.45, sector: "Auto" },
  { symbol: "HINDALCO", name: "Hindalco", price: 567.3, change: -1.56, sector: "Metals" },
  { symbol: "ADANIENT", name: "Adani Enterprises", price: 2890.5, change: 0.89, sector: "Diversified" },
  { symbol: "WIPRO", name: "Wipro", price: 456.8, change: -0.45, sector: "IT" },
  { symbol: "HDFCLIFE", name: "HDFC Life", price: 634.2, change: 1.23, sector: "Insurance" },
  { symbol: "BAJAJ-AUTO", name: "Bajaj Auto", price: 8567.9, change: 0.78, sector: "Auto" },
  { symbol: "LTIM", name: "LTIMindtree", price: 5234.6, change: -0.67, sector: "IT" },
]

export const TRADING_PLATFORMS = [
  { id: "zerodha", name: "Zerodha", logo: "Z" },
  { id: "groww", name: "Groww", logo: "G" },
  { id: "angelone", name: "Angel One", logo: "A" },
  { id: "upstox", name: "Upstox", logo: "U" },
  { id: "others", name: "Others", logo: "O" },
]

export const RISK_REWARD_RATIOS = [
  { value: "1:1", label: "1:1" },
  { value: "2:1", label: "2:1" },
  { value: "3:1", label: "3:1" },
  { value: "4:1", label: "4:1" },
  { value: "5:1", label: "5:1" },
]

export const DUMMY_SUGGESTIONS = [
  {
    id: "1",
    stockSymbol: "RELIANCE",
    stockName: "Reliance Industries",
    timestamp: "2024-12-14T09:30:00",
    entry: 2450.0,
    stopLoss: 2420.0,
    target: 2510.0,
    outcome: "target_hit",
    profit: 60.0,
  },
  {
    id: "2",
    stockSymbol: "TCS",
    stockName: "Tata Consultancy Services",
    timestamp: "2024-12-14T10:15:00",
    entry: 3880.0,
    stopLoss: 3850.0,
    target: 3940.0,
    outcome: "stoploss_hit",
    profit: -30.0,
  },
  {
    id: "3",
    stockSymbol: "HDFCBANK",
    stockName: "HDFC Bank",
    timestamp: "2024-12-13T11:00:00",
    entry: 1670.0,
    stopLoss: 1650.0,
    target: 1710.0,
    outcome: "target_hit",
    profit: 40.0,
  },
  {
    id: "4",
    stockSymbol: "INFY",
    stockName: "Infosys",
    timestamp: "2024-12-13T14:30:00",
    entry: 1515.0,
    stopLoss: 1495.0,
    target: 1555.0,
    outcome: "no_trade",
    profit: 0,
  },
  {
    id: "5",
    stockSymbol: "ICICIBANK",
    stockName: "ICICI Bank",
    timestamp: "2024-12-12T09:45:00",
    entry: 1040.0,
    stopLoss: 1020.0,
    target: 1080.0,
    outcome: "target_hit",
    profit: 40.0,
  },
]

export const DUMMY_CHAT_MESSAGES = [
  {
    id: "1",
    role: "assistant" as const,
    content:
      "Welcome! I'm your AI trading assistant. Select a stock from the left panel to get started with analysis and suggestions.",
  },
]

export const generateStockFundamentals = (symbol: string) => {
  const stock = NIFTY_50_STOCKS.find((s) => s.symbol === symbol)
  if (!stock) return null

  return {
    symbol: stock.symbol,
    name: stock.name,
    currentPrice: stock.price,
    change: stock.change,
    dayHigh: stock.price * 1.02,
    dayLow: stock.price * 0.98,
    volume: Math.floor(Math.random() * 10000000) + 1000000,
    avgVolume: Math.floor(Math.random() * 8000000) + 500000,
    marketCap: `₹${(Math.random() * 20 + 1).toFixed(2)}L Cr`,
    pe: (Math.random() * 40 + 10).toFixed(2),
    eps: (Math.random() * 100 + 10).toFixed(2),
    week52High: stock.price * 1.25,
    week52Low: stock.price * 0.75,
    sector: stock.sector,
  }
}

export const generateAISuggestion = (symbol: string) => {
  const stock = NIFTY_50_STOCKS.find((s) => s.symbol === symbol)
  if (!stock) return null

  const isLong = Math.random() > 0.5
  const entry = stock.price
  const stopLoss = isLong ? entry * 0.985 : entry * 1.015
  const target = isLong ? entry * 1.025 : entry * 0.975

  return {
    type: isLong ? "LONG" : "SHORT",
    entry: entry.toFixed(2),
    stopLoss: stopLoss.toFixed(2),
    target: target.toFixed(2),
    riskReward: "2.5:1",
    confidence: Math.floor(Math.random() * 20 + 70),
    reasoning: [
      `${stock.name} is showing ${isLong ? "bullish" : "bearish"} momentum on the 15-minute chart`,
      `RSI at ${Math.floor(Math.random() * 30 + (isLong ? 45 : 25))} indicates ${isLong ? "strength" : "weakness"}`,
      `MACD crossover ${isLong ? "above" : "below"} signal line confirms trend`,
      `Volume surge of ${Math.floor(Math.random() * 50 + 20)}% above average`,
      `Key support/resistance level at ₹${(isLong ? stopLoss : target).toFixed(2)}`,
    ],
    timeframe: "Intraday (15-30 min holding)",
  }
}
