"use client"

import { TrendingUp, TrendingDown, Activity, BarChart3, PieChart, Calendar } from "lucide-react"
import { generateStockFundamentals } from "@/utils/dummy-data"
import { cn } from "@/utils/utils"

interface StockFundamentalsProps {
  symbol: string
}

export function StockFundamentals({ symbol }: StockFundamentalsProps) {
  const fundamentals = generateStockFundamentals(symbol)

  if (!fundamentals) return null

  return (
    <div className="p-4 border-b border-border bg-card/50 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{fundamentals.symbol}</h2>
          <p className="text-muted-foreground">{fundamentals.name}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold font-mono text-foreground">₹{fundamentals.currentPrice.toLocaleString()}</p>
          <p
            className={cn(
              "flex items-center justify-end gap-1 text-sm font-medium",
              fundamentals.change >= 0 ? "text-profit" : "text-loss",
            )}
          >
            {fundamentals.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {fundamentals.change >= 0 ? "+" : ""}
            {fundamentals.change.toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-secondary/50 rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity className="w-4 h-4" />
            <span className="text-xs">Day Range</span>
          </div>
          <p className="text-sm font-medium text-foreground">
            ₹{fundamentals.dayLow.toFixed(2)} - ₹{fundamentals.dayHigh.toFixed(2)}
          </p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BarChart3 className="w-4 h-4" />
            <span className="text-xs">Volume</span>
          </div>
          <p className="text-sm font-medium text-foreground">{(fundamentals.volume / 1000000).toFixed(2)}M</p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <PieChart className="w-4 h-4" />
            <span className="text-xs">Market Cap</span>
          </div>
          <p className="text-sm font-medium text-foreground">{fundamentals.marketCap}</p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-xs">52W Range</span>
          </div>
          <p className="text-sm font-medium text-foreground">
            ₹{fundamentals.week52Low.toFixed(0)} - ₹{fundamentals.week52High.toFixed(0)}
          </p>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div>
          <span className="text-muted-foreground">P/E: </span>
          <span className="font-medium text-foreground">{fundamentals.pe}</span>
        </div>
        <div>
          <span className="text-muted-foreground">EPS: </span>
          <span className="font-medium text-foreground">₹{fundamentals.eps}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Sector: </span>
          <span className="font-medium text-foreground">{fundamentals.sector}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Avg Volume: </span>
          <span className="font-medium text-foreground">{(fundamentals.avgVolume / 1000000).toFixed(2)}M</span>
        </div>
      </div>
    </div>
  )
}
