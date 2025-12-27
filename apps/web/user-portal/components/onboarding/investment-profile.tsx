"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, IndianRupee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RISK_REWARD_RATIOS } from "@/utils/dummy-data"

export function InvestmentProfile() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    capital: "",
    dailyProfitTarget: "",
    dailyMaxLoss: "",
    monthlyLossLimit: "",
    monthlyProfitLimit: "",
    riskRewardRatio: "",
  })

  const handleContinue = () => {
    router.push("/onboarding/confirmation")
  }

  const isValid = formData.capital && formData.dailyProfitTarget && formData.dailyMaxLoss && formData.riskRewardRatio

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="capital" className="text-foreground">
            Current Capital in Hand *
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="capital"
              type="number"
              placeholder="100000"
              className="pl-10 h-12 bg-secondary border-border focus:border-primary"
              value={formData.capital}
              onChange={(e) => setFormData({ ...formData, capital: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dailyProfitTarget" className="text-foreground">
            Daily Profit Target *
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="dailyProfitTarget"
              type="number"
              placeholder="5000"
              className="pl-10 h-12 bg-secondary border-border focus:border-primary"
              value={formData.dailyProfitTarget}
              onChange={(e) => setFormData({ ...formData, dailyProfitTarget: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dailyMaxLoss" className="text-foreground">
            Daily Max Loss Limit *
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="dailyMaxLoss"
              type="number"
              placeholder="2000"
              className="pl-10 h-12 bg-secondary border-border focus:border-primary"
              value={formData.dailyMaxLoss}
              onChange={(e) => setFormData({ ...formData, dailyMaxLoss: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="riskRewardRatio" className="text-foreground">
            Risk Reward Ratio *
          </Label>
          <Select
            value={formData.riskRewardRatio}
            onValueChange={(value) => setFormData({ ...formData, riskRewardRatio: value })}
          >
            <SelectTrigger className="h-12 bg-secondary border-border focus:border-primary">
              <SelectValue placeholder="Select ratio" />
            </SelectTrigger>
            <SelectContent>
              {RISK_REWARD_RATIOS.map((ratio) => (
                <SelectItem key={ratio.value} value={ratio.value}>
                  {ratio.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthlyLossLimit" className="text-foreground">
            Monthly Loss Limit (Optional)
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="monthlyLossLimit"
              type="number"
              placeholder="20000"
              className="pl-10 h-12 bg-secondary border-border focus:border-primary"
              value={formData.monthlyLossLimit}
              onChange={(e) => setFormData({ ...formData, monthlyLossLimit: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthlyProfitLimit" className="text-foreground">
            Monthly Profit Limit (Optional)
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="monthlyProfitLimit"
              type="number"
              placeholder="50000"
              className="pl-10 h-12 bg-secondary border-border focus:border-primary"
              value={formData.monthlyProfitLimit}
              onChange={(e) => setFormData({ ...formData, monthlyProfitLimit: e.target.value })}
            />
          </div>
        </div>
      </div>

      <Button
        onClick={handleContinue}
        className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        disabled={!isValid}
      >
        Continue
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  )
}
