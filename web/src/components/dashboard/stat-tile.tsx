"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type StatTileProps = {
  title: string
  value: string | number
  helper?: string
  icon: React.ComponentType<{ className?: string }>
  tone?: "cyan" | "amber" | "emerald" | "rose" | "slate"
}

const toneStyles = {
  cyan: "text-cyan-300 bg-cyan-500/10",
  amber: "text-amber-300 bg-amber-400/10",
  emerald: "text-emerald-300 bg-emerald-400/10",
  rose: "text-rose-300 bg-rose-400/10",
  slate: "text-slate-300 bg-slate-400/10",
}

export function StatTile({ title, value, helper, icon: Icon, tone = "cyan" }: StatTileProps) {
  return (
    <Card className="dashboard-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
          <p className="mt-3 text-3xl font-semibold">{value}</p>
          {helper && <p className="mt-2 text-sm text-muted-foreground">{helper}</p>}
        </div>
        <div className={cn("rounded-2xl p-3", toneStyles[tone])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  )
}
