"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Sparkles, Bot, User, TrendingUp, TrendingDown, Target, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { generateAISuggestion, DUMMY_CHAT_MESSAGES } from "@/utils/dummy-data"
import { cn } from "@/utils/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  suggestion?: ReturnType<typeof generateAISuggestion>
}

interface ChatInterfaceProps {
  selectedStock: string | null
}

export function ChatInterface({ selectedStock }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(DUMMY_CHAT_MESSAGES)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleGetSuggestion = () => {
    if (!selectedStock) return

    setIsLoading(true)
    const suggestion = generateAISuggestion(selectedStock)

    setTimeout(() => {
      const newMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: `Here's my analysis for **${selectedStock}**:`,
        suggestion: suggestion || undefined,
      }
      setMessages((prev) => [...prev, newMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Based on your question about ${selectedStock || "the market"}, I can see that the current market conditions suggest a cautious approach. The technical indicators show mixed signals, and I recommend waiting for a clearer trend before taking a position. Would you like me to elaborate on any specific aspect?`,
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}>
            {message.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            <div
              className={cn(
                "max-w-[80%] rounded-2xl p-4 space-y-3",
                message.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground",
              )}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>

              {/* AI Suggestion Card */}
              {message.suggestion && (
                <div className="bg-card border border-border rounded-xl p-4 space-y-4 mt-3">
                  {/* Trade Type Badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-sm font-semibold",
                        message.suggestion.type === "LONG" ? "bg-profit/20 text-profit" : "bg-loss/20 text-loss",
                      )}
                    >
                      {message.suggestion.type === "LONG" ? (
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" /> LONG
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <TrendingDown className="w-4 h-4" /> SHORT
                        </span>
                      )}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Confidence: <span className="text-primary font-semibold">{message.suggestion.confidence}%</span>
                    </span>
                  </div>

                  {/* Price Levels */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-secondary rounded-lg p-3 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Entry</p>
                      <p className="font-mono font-semibold text-foreground">₹{message.suggestion.entry}</p>
                    </div>
                    <div className="bg-loss/10 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-xs text-loss mb-1">
                        <ShieldAlert className="w-3 h-3" /> Stop Loss
                      </div>
                      <p className="font-mono font-semibold text-loss">₹{message.suggestion.stopLoss}</p>
                    </div>
                    <div className="bg-profit/10 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-xs text-profit mb-1">
                        <Target className="w-3 h-3" /> Target
                      </div>
                      <p className="font-mono font-semibold text-profit">₹{message.suggestion.target}</p>
                    </div>
                  </div>

                  {/* Risk Reward */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Risk:Reward</span>
                    <span className="font-semibold text-foreground">{message.suggestion.riskReward}</span>
                  </div>

                  {/* Reasoning */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Analysis</p>
                    <ul className="space-y-1">
                      {message.suggestion.reasoning.map((reason, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Timeframe */}
                  <p className="text-xs text-muted-foreground border-t border-border pt-3">
                    <span className="font-medium">Timeframe:</span> {message.suggestion.timeframe}
                  </p>
                </div>
              )}
            </div>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <div className="bg-secondary rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border bg-card/50 space-y-3">
        {/* Get AI Suggestion Button */}
        {selectedStock && (
          <Button
            onClick={handleGetSuggestion}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
            disabled={isLoading}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Get AI Suggestion for {selectedStock}
          </Button>
        )}

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            placeholder={selectedStock ? "Ask a follow-up question..." : "Select a stock to get started..."}
            className="flex-1 h-12 bg-secondary border-border"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!selectedStock}
          />
          <Button
            type="submit"
            size="icon"
            className="h-12 w-12 bg-primary hover:bg-primary/90"
            disabled={!input.trim() || isLoading}
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  )
}
