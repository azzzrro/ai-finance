"use client"

import { useState } from "react"
import { Search, TrendingUp, TrendingDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { NIFTY_50_STOCKS } from "@/utils/dummy-data"
import { cn } from "@/utils/utils"

interface StockListProps {
  selectedStock: string | null
  onSelectStock: (symbol: string) => void
}

export function StockList({ selectedStock, onSelectStock }: StockListProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredStocks = NIFTY_50_STOCKS.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border space-y-3">
        <h2 className="font-semibold text-foreground">Nifty 50 Stocks</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search stocks..."
            className="pl-9 h-10 bg-secondary border-border"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Stock List */}
      <div className="flex-1 overflow-y-auto">
        {filteredStocks.map((stock) => (
          <button
            key={stock.symbol}
            onClick={() => onSelectStock(stock.symbol)}
            className={cn(
              "w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors border-b border-border/50",
              selectedStock === stock.symbol && "bg-primary/10 border-l-2 border-l-primary",
            )}
          >
            <div className="text-left">
              <p className="font-medium text-foreground">{stock.symbol}</p>
              <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm text-foreground">₹{stock.price.toLocaleString()}</p>
              <p
                className={cn(
                  "text-xs flex items-center justify-end gap-1",
                  stock.change >= 0 ? "text-profit" : "text-loss",
                )}
              >
                {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stock.change >= 0 ? "+" : ""}
                {stock.change.toFixed(2)}%
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
