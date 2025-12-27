"use client"

import { useState } from "react"
import { Save, IndianRupee, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TRADING_PLATFORMS, RISK_REWARD_RATIOS } from "@/utils/dummy-data"

export function SettingsSection() {
  const [isSaving, setIsSaving] = useState(false)
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["zerodha"])
  const [formData, setFormData] = useState({
    capital: "100000",
    dailyProfitTarget: "5000",
    dailyMaxLoss: "2000",
    monthlyLossLimit: "20000",
    monthlyProfitLimit: "50000",
    riskRewardRatio: "2:1",
  })

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => setIsSaving(false), 1000)
  }

  return (
    <div className="space-y-6">
      {/* Trading Platforms */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Trading Platforms</h3>
          <p className="text-sm text-muted-foreground">Select the platforms you use for trading</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {TRADING_PLATFORMS.map((platform) => {
            const isSelected = selectedPlatforms.includes(platform.id)
            return (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected ? "border-primary bg-primary/10" : "border-border bg-secondary hover:border-primary/50"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
                      isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                    }`}
                  >
                    {platform.logo}
                  </div>
                  <span className="text-sm font-medium text-foreground">{platform.name}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Investment Profile */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Investment Profile</h3>
          <p className="text-sm text-muted-foreground">Configure your trading limits and targets</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="capital" className="text-foreground">
              Current Capital in Hand
            </Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="capital"
                type="number"
                className="pl-10 h-12 bg-secondary border-border focus:border-primary"
                value={formData.capital}
                onChange={(e) => setFormData({ ...formData, capital: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dailyProfitTarget" className="text-foreground">
              Daily Profit Target
            </Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="dailyProfitTarget"
                type="number"
                className="pl-10 h-12 bg-secondary border-border focus:border-primary"
                value={formData.dailyProfitTarget}
                onChange={(e) => setFormData({ ...formData, dailyProfitTarget: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dailyMaxLoss" className="text-foreground">
              Daily Max Loss Limit
            </Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="dailyMaxLoss"
                type="number"
                className="pl-10 h-12 bg-secondary border-border focus:border-primary"
                value={formData.dailyMaxLoss}
                onChange={(e) => setFormData({ ...formData, dailyMaxLoss: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="riskRewardRatio" className="text-foreground">
              Risk Reward Ratio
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
                className="pl-10 h-12 bg-secondary border-border focus:border-primary"
                value={formData.monthlyProfitLimit}
                onChange={(e) => setFormData({ ...formData, monthlyProfitLimit: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={handleSave}
        className="bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={isSaving}
      >
        {isSaving ? (
          <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </>
        )}
      </Button>
    </div>
  )
}
