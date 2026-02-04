"use client"

export const dynamic = "force-dynamic"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { MapPin, AlertCircle, Users, MessageSquare, Send } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button as UIButton } from "@/components/ui/button"
import { ConnectivityMap } from "@/components/connectivity-map"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { apiClient } from "@/lib/api-client"
import {
  mapCommunityDashboardStats,
  type ApiCommunityReport,
  type ApiDashboardStats,
  type UiCommunityDashboardStats,
} from "@/lib/api-adapters"

export default function CommunityDashboard() {
  const [stats, setStats] = useState<UiCommunityDashboardStats | null>(null)
  const [reports, setReports] = useState<ApiCommunityReport[]>([])
  const [reportText, setReportText] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboard, communityReports] = await Promise.all([
          apiClient.get<ApiDashboardStats>("/analytics/dashboard"),
          apiClient.get<ApiCommunityReport[]>("/analytics/community-reports"),
        ])
        setStats(
          mapCommunityDashboardStats(dashboard, {
            connectivity_data: [
              { day: "Mon", quality: 60 },
              { day: "Tue", quality: 65 },
              { day: "Wed", quality: 70 },
              { day: "Thu", quality: 68 },
              { day: "Fri", quality: 75 },
              { day: "Sat", quality: 72 },
              { day: "Sun", quality: 70 },
            ],
          })
        )
        setReports(communityReports)
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch community dashboard data:", error)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setReportText("")
  }

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <AuthGuard>
      <DashboardShell
        title="Community Pulse"
        subtitle="Localized coverage, reports, and community response"
        badge="Community"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Your Area"
            value={stats?.area_name || "N/A"}
            helper="Service zone"
            icon={MapPin}
            tone="cyan"
          />
          <StatTile
            title="Signal Quality"
            value={stats?.signal_quality || "Unknown"}
            helper="Rolling 7-day"
            icon={AlertCircle}
            tone="amber"
          />
          <StatTile
            title="Nearby Reports"
            value={stats?.nearby_reports || 0}
            helper="Last 24h"
            icon={MessageSquare}
            tone="rose"
          />
          <StatTile
            title="Community Members"
            value={stats?.community_members || 0}
            helper="Engaged contributors"
            icon={Users}
            tone="emerald"
          />
        </div>

        <Tabs defaultValue="overview" className="mt-8 space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Coverage Map</TabsTrigger>
            <TabsTrigger value="report">Report Issue</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Connectivity Trend</h2>
              <ChartContainer
                config={{
                  quality: {
                    label: "Signal Quality",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="mt-6 h-[280px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats?.connectivity_data || []}>
                    <defs>
                      <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-quality)" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="var(--color-quality)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="quality"
                      stroke="var(--color-quality)"
                      fillOpacity={1}
                      fill="url(#colorQuality)"
                      name="Signal Quality"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>

            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Recent Community Reports</h2>
              <div className="mt-4 space-y-3">
                {reports.map((report, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div>
                      <p className="font-semibold">{report.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.author} • {report.time}
                      </p>
                    </div>
                    <Badge variant="outline">{report.votes} votes</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="map">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Area Coverage Map</h2>
              <div className="mt-4">
                <ConnectivityMap
                  connectivityData={[
                    { latitude: -1.2921, longitude: 36.8219, weight: 0.8 },
                    { latitude: -1.2865, longitude: 36.8155, weight: 0.6 },
                    { latitude: -1.295, longitude: 36.83, weight: 0.7 },
                  ]}
                  showUserLocation={true}
                  showHeatmap={true}
                  height="h-96"
                />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="report">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Report Connectivity Issue</h2>
              <form onSubmit={handleReportSubmit} className="mt-4 space-y-4">
                <Input
                  placeholder="Describe the issue you're experiencing..."
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  required
                />
                <UIButton type="submit" className="bg-cyan-500 text-white hover:bg-cyan-400">
                  <Send className="mr-2 h-4 w-4" />
                  Submit Report
                </UIButton>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </DashboardShell>
    </AuthGuard>
  )
}
