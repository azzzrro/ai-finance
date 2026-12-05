import type React from "react"
import { Info } from "lucide-react"

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm text-foreground"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div className="space-y-1">{children}</div>
    </div>
  )
}
