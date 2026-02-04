"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { apiClient } from "@/lib/api-client"
import { MapPin, TrendingUp, AlertCircle, Users, Zap } from "lucide-react"

interface DashboardStats {
  total_locations: number
  total_data_points: number
  active_alerts: number
  avg_signal_strength: number
  top_providers: Array<{ provider: string; count: number }>
  recent_reports: Array<{
    id: string
    location: string
    signal_strength: number
    provider: string
    timestamp: string
  }>
}

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchDashboardData = useCallback(async () => {
    try {
      setError("")
      const data = await apiClient.get<DashboardStats>("/analytics/dashboard")
      setStats(data)
    } catch (err) {
      setError("Failed to load dashboard data")
      if (process.env.NODE_ENV === "development") {
        console.error(err)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const handleNavigation = useCallback((path: string) => {
    router.push(path)
  }, [router])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <AuthGuard>
      <DashboardShell
        title="SRCA Overview"
        subtitle="Live network intelligence and operational pulse"
        badge="Realtime"
        actions={
          <Button
            className="bg-cyan-500/90 text-white hover:bg-cyan-500"
            onClick={() => handleNavigation("/dashboard/admin")}
          >
            Admin Console
          </Button>
        }
      >
        {error && (
          <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Total Locations"
            value={stats?.total_locations || 0}
            helper="Active coverage points"
            icon={MapPin}
            tone="cyan"
          />
          <StatTile
            title="Data Points"
            value={stats?.total_data_points || 0}
            helper="New submissions today"
            icon={TrendingUp}
            tone="amber"
          />
          <StatTile
            title="Active Alerts"
            value={stats?.active_alerts || 0}
            helper="Needs review"
            icon={AlertCircle}
            tone="rose"
          />
          <StatTile
            title="Avg Signal"
            value={`${stats?.avg_signal_strength || 0} dBm`}
            helper="Rolling 24h"
            icon={Zap}
            tone="emerald"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_1fr]">
          <Card className="dashboard-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Top Providers</p>
                <h3 className="mt-2 text-lg font-semibold">Coverage leaders</h3>
              </div>
              <Badge className="bg-white/10 text-cyan-100">Last 24h</Badge>
            </div>
            <div className="mt-6 space-y-4">
              {stats?.top_providers?.map((provider) => (
                <div key={provider.provider} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                  <span className="font-medium">{provider.provider}</span>
                  <Badge variant="secondary">{provider.count} reports</Badge>
                </div>
              )) || (
                <p className="text-muted-foreground">No provider data available</p>
              )}
            </div>
          </Card>

          <Card className="dashboard-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Recent Reports</p>
                <h3 className="mt-2 text-lg font-semibold">Field observations</h3>
              </div>
              <Badge className="bg-white/10 text-cyan-100">Live feed</Badge>
            </div>
            <div className="mt-6 space-y-4">
              {stats?.recent_reports?.map((report) => (
                <div key={report.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{report.location}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.provider} • {report.signal_strength} dBm
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {new Date(report.timestamp).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>
              )) || (
                <p className="text-muted-foreground">No recent reports</p>
              )}
            </div>
          </Card>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Button
            variant="outline"
            className="dashboard-card flex h-auto flex-col gap-2 border-white/10 py-6 text-white"
            onClick={() => handleNavigation("/dashboard/admin")}
          >
            <MapPin className="h-6 w-6" />
            <span>Coverage Map</span>
          </Button>
          <Button
            variant="outline"
            className="dashboard-card flex h-auto flex-col gap-2 border-white/10 py-6 text-white"
            onClick={() => handleNavigation("/dashboard/community")}
          >
            <Users className="h-6 w-6" />
            <span>Community Reports</span>
          </Button>
          <Button
            variant="outline"
            className="dashboard-card flex h-auto flex-col gap-2 border-white/10 py-6 text-white"
            onClick={() => handleNavigation("/dashboard/government")}
          >
            <TrendingUp className="h-6 w-6" />
            <span>Policy Analytics</span>
          </Button>
        </div>
      </DashboardShell>
    </AuthGuard>
  )
}
