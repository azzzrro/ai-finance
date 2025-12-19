"use client"

import { useState } from "react"
import { Navbar } from "@/components/dashboard/navbar"
import { StockList } from "@/components/dashboard/stock-list"
import { StockFundamentals } from "@/components/dashboard/stock-fundamentals"
import { ChatInterface } from "@/components/dashboard/chat-interface"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16 h-screen flex">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="fixed bottom-4 left-4 z-50 lg:hidden bg-primary text-primary-foreground shadow-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>

        {/* Stock List - Sidebar */}
        <aside
          className={`
            fixed lg:relative inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 ease-in-out
            lg:transform-none pt-16 lg:pt-0
            ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          <StockList
            selectedStock={selectedStock}
            onSelectStock={(symbol) => {
              setSelectedStock(symbol)
              setIsMobileMenuOpen(false)
            }}
          />
        </aside>

        {/* Overlay for mobile */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-0">
          {selectedStock ? (
            <>
              <StockFundamentals symbol={selectedStock} />
              <ChatInterface selectedStock={selectedStock} />
            </>
          ) : (
            <EmptyState />
          )}
        </main>
      </div>
    </div>
  )
}
