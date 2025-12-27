"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TRADING_PLATFORMS } from "@/utils/dummy-data"

export function PlatformSelection() {
  const router = useRouter()
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const handleContinue = () => {
    router.push("/onboarding/profile")
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {TRADING_PLATFORMS.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id)
          return (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={`relative p-6 rounded-xl border-2 transition-all duration-200 ${
                isSelected ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold ${
                    isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                  }`}
                >
                  {platform.logo}
                </div>
                <span className="font-medium text-foreground">{platform.name}</span>
              </div>
            </button>
          )
        })}
      </div>

      <Button
        onClick={handleContinue}
        className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        disabled={selectedPlatforms.length === 0}
      >
        Continue
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  )
}
