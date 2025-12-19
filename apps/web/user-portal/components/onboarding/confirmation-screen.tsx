"use client"

import { useRouter } from "next/navigation"
import { ArrowRight, Check, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"

export function ConfirmationScreen() {
  const router = useRouter()
  const [agreed, setAgreed] = useState(false)

  const handleConfirm = () => {
    router.push("/dashboard")
  }

  // Dummy data for display
  const profileSummary = {
    platforms: ["Zerodha", "Groww"],
    capital: "₹1,00,000",
    dailyProfitTarget: "₹5,000",
    dailyMaxLoss: "₹2,000",
    monthlyLossLimit: "₹20,000",
    monthlyProfitLimit: "₹50,000",
    riskRewardRatio: "2:1",
  }

  return (
    <div className="space-y-8">
      {/* Summary Card */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        <h3 className="text-lg font-semibold text-foreground">Profile Summary</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Trading Platforms</p>
            <p className="font-medium text-foreground">{profileSummary.platforms.join(", ")}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Capital in Hand</p>
            <p className="font-medium text-foreground">{profileSummary.capital}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Daily Profit Target</p>
            <p className="font-medium text-primary">{profileSummary.dailyProfitTarget}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Daily Max Loss</p>
            <p className="font-medium text-destructive">{profileSummary.dailyMaxLoss}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Monthly Loss Limit</p>
            <p className="font-medium text-foreground">{profileSummary.monthlyLossLimit}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Monthly Profit Limit</p>
            <p className="font-medium text-foreground">{profileSummary.monthlyProfitLimit}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Risk Reward Ratio</p>
            <p className="font-medium text-foreground">{profileSummary.riskRewardRatio}</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-warning/10 border border-warning/30 rounded-xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Important Disclaimer</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Trading in financial markets involves substantial risk of loss and is not suitable for all investors. The
              AI suggestions provided by TradeMind AI are for informational purposes only and should not be considered
              as financial advice. Past performance does not guarantee future results. You should carefully consider
              your investment objectives, risk tolerance, and financial situation before trading.
            </p>
          </div>
        </div>
      </div>

      {/* Agreement Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="agree"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked as boolean)}
          className="mt-1"
        />
        <label htmlFor="agree" className="text-sm text-muted-foreground cursor-pointer leading-relaxed">
          I understand and accept the risks involved in trading. I confirm that the information provided is accurate and
          I agree to the Terms of Service and Privacy Policy.
        </label>
      </div>

      <Button
        onClick={handleConfirm}
        className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        disabled={!agreed}
      >
        <Check className="mr-2 w-5 h-5" />
        Confirm & Start Trading
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  )
}
