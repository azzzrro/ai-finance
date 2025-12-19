"use client"

import { BarChart3 } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center space-y-4 max-w-md">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
          <BarChart3 className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">Select a Stock</h3>
        <p className="text-muted-foreground leading-relaxed">
          Choose a stock from the Nifty 50 list on the left to view its fundamentals and get AI-powered trading
          suggestions.
        </p>
      </div>
    </div>
  )
}
