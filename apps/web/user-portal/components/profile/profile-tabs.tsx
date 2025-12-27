"use client"

import { useState } from "react"
import { User, Settings, Shield } from "lucide-react"
import { cn } from "@/utils/utils"
import { ProfileSection } from "./profile-section"
import { SettingsSection } from "./settings-section"
import { SecuritySection } from "./security-section"

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "security", label: "Security", icon: Shield },
]

export function ProfileTabs() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px",
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "profile" && <ProfileSection />}
        {activeTab === "settings" && <SettingsSection />}
        {activeTab === "security" && <SecuritySection />}
      </div>
    </div>
  )
}
