"use client"

import { useState } from "react"
import { Search, Filter, TrendingUp, TrendingDown, Minus, Calendar, ArrowUpDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DUMMY_SUGGESTIONS } from "@/utils/dummy-data"
import { cn } from "@/utils/utils"

export function SuggestionsTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [outcomeFilter, setOutcomeFilter] = useState<string>("all")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const filteredSuggestions = DUMMY_SUGGESTIONS.filter((suggestion) => {
    const matchesSearch =
      suggestion.stockSymbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      suggestion.stockName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesOutcome =
      outcomeFilter === "all" ||
      (outcomeFilter === "profit" && suggestion.profit > 0) ||
      (outcomeFilter === "loss" && suggestion.profit < 0) ||
      (outcomeFilter === "no_trade" && suggestion.profit === 0)
    return matchesSearch && matchesOutcome
  }).sort((a, b) => {
    const dateA = new Date(a.timestamp).getTime()
    const dateB = new Date(b.timestamp).getTime()
    return sortOrder === "desc" ? dateB - dateA : dateA - dateB
  })

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome) {
      case "target_hit":
        return <TrendingUp className="w-4 h-4 text-profit" />
      case "stoploss_hit":
        return <TrendingDown className="w-4 h-4 text-loss" />
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getOutcomeLabel = (outcome: string) => {
    switch (outcome) {
      case "target_hit":
        return "Target Hit"
      case "stoploss_hit":
        return "Stop Loss Hit"
      default:
        return "No Trade"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by stock name or symbol..."
            className="pl-9 h-11 bg-secondary border-border"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={outcomeFilter} onValueChange={setOutcomeFilter}>
            <SelectTrigger className="w-[160px] h-11 bg-secondary border-border">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Outcomes</SelectItem>
              <SelectItem value="profit">Profit</SelectItem>
              <SelectItem value="loss">Loss</SelectItem>
              <SelectItem value="no_trade">No Trade</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="h-11 bg-secondary border-border"
            onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
          >
            <Calendar className="w-4 h-4 mr-2" />
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Stock</th>
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Date & Time</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Entry</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Stop Loss</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Target</th>
                <th className="text-center p-4 text-sm font-semibold text-muted-foreground">Outcome</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">P&L</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuggestions.map((suggestion) => (
                <tr key={suggestion.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-foreground">{suggestion.stockSymbol}</p>
                    <p className="text-xs text-muted-foreground">{suggestion.stockName}</p>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{formatDate(suggestion.timestamp)}</td>
                  <td className="p-4 text-right font-mono text-foreground">₹{suggestion.entry.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono text-loss">₹{suggestion.stopLoss.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono text-profit">₹{suggestion.target.toFixed(2)}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      {getOutcomeIcon(suggestion.outcome)}
                      <span className="text-sm">{getOutcomeLabel(suggestion.outcome)}</span>
                    </div>
                  </td>
                  <td
                    className={cn(
                      "p-4 text-right font-mono font-semibold",
                      suggestion.profit > 0
                        ? "text-profit"
                        : suggestion.profit < 0
                          ? "text-loss"
                          : "text-muted-foreground",
                    )}
                  >
                    {suggestion.profit > 0 ? "+" : ""}
                    {suggestion.profit !== 0 ? `₹${suggestion.profit.toFixed(2)}` : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-border">
          {filteredSuggestions.map((suggestion) => (
            <div key={suggestion.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">{suggestion.stockSymbol}</p>
                  <p className="text-xs text-muted-foreground">{suggestion.stockName}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getOutcomeIcon(suggestion.outcome)}
                  <span
                    className={cn(
                      "font-mono font-semibold",
                      suggestion.profit > 0
                        ? "text-profit"
                        : suggestion.profit < 0
                          ? "text-loss"
                          : "text-muted-foreground",
                    )}
                  >
                    {suggestion.profit > 0 ? "+" : ""}
                    {suggestion.profit !== 0 ? `₹${suggestion.profit.toFixed(2)}` : "-"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-secondary/50 rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Entry</p>
                  <p className="font-mono text-sm text-foreground">₹{suggestion.entry.toFixed(0)}</p>
                </div>
                <div className="bg-loss/10 rounded-lg p-2">
                  <p className="text-xs text-loss">SL</p>
                  <p className="font-mono text-sm text-loss">₹{suggestion.stopLoss.toFixed(0)}</p>
                </div>
                <div className="bg-profit/10 rounded-lg p-2">
                  <p className="text-xs text-profit">Target</p>
                  <p className="font-mono text-sm text-profit">₹{suggestion.target.toFixed(0)}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{formatDate(suggestion.timestamp)}</p>
            </div>
          ))}
        </div>

        {filteredSuggestions.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No suggestions found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
