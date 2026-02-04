"use client"

export const dynamic = "force-dynamic"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Wifi, Activity, Clock, Zap } from "lucide-react"

import { ConnectivityMap } from "@/components/connectivity-map"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { apiClient } from "@/lib/api-client"
import {
  mapSchoolDashboardStats,
  type ApiDashboardStats,
  type ApiSchoolMetrics,
  type UiSchoolDashboardStats,
} from "@/lib/api-adapters"

export default function SchoolDashboard() {
  const [stats, setStats] = useState<UiSchoolDashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboard, schoolMetrics] = await Promise.all([
          apiClient.get<ApiDashboardStats>("/analytics/dashboard"),
          apiClient.get<ApiSchoolMetrics>("/analytics/school-metrics"),
        ])
        setStats(
          mapSchoolDashboardStats(dashboard, {
            performance_data: schoolMetrics.performance_data,
            usage_data: schoolMetrics.usage_data,
          })
        )
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch school dashboard data:", error)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <AuthGuard requiredRole="school">
      <DashboardShell
        title="School Network Studio"
        subtitle="Performance, reliability, and student access metrics"
        badge="School"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Internet Speed"
            value={`${stats?.current_speed || 0} Mbps`}
            helper="Streaming ready"
            icon={Zap}
            tone="cyan"
          />
          <StatTile
            title="Signal Strength"
            value={`${stats?.signal_strength || 0}%`}
            helper="Stable"
            icon={Wifi}
            tone="emerald"
          />
          <StatTile
            title="Uptime"
            value={`${stats?.uptime || 0}%`}
            helper="Last 30 days"
            icon={Activity}
            tone="amber"
          />
          <StatTile
            title="Latency"
            value={`${stats?.latency || 0} ms`}
            helper="Low jitter"
            icon={Clock}
            tone="rose"
          />
        </div>

        <Tabs defaultValue="performance" className="mt-8 space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/5">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
            <TabsTrigger value="coverage">Coverage</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <Card className="dashboard-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Performance</p>
                  <h2 className="mt-2 text-lg font-semibold">Speed vs Signal</h2>
                </div>
                <Badge className="bg-white/10 text-cyan-100">Today</Badge>
              </div>
              <ChartContainer
                config={{
                  speed: { label: "Speed", color: "hsl(var(--chart-1))" },
                  signal: { label: "Signal", color: "hsl(var(--chart-2))" },
                }}
                className="mt-6 h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats?.performance_data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="speed" stroke="var(--color-speed)" name="Speed" />
                    <Line type="monotone" dataKey="signal" stroke="var(--color-signal)" name="Signal" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="usage">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Student Usage</h2>
              <ChartContainer
                config={{
                  users: { label: "Users", color: "hsl(var(--chart-1))" },
                  bandwidth: { label: "Bandwidth", color: "hsl(var(--chart-2))" },
                }}
                className="mt-6 h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.usage_data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="users" fill="var(--color-users)" name="Users" />
                    <Bar dataKey="bandwidth" fill="var(--color-bandwidth)" name="Bandwidth" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="coverage">
            <Card className="dashboard-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Campus Coverage</h2>
                <Badge className="bg-white/10 text-cyan-100">Realtime</Badge>
              </div>
              <div className="mt-4">
                <ConnectivityMap
                  connectivityData={[
                    { latitude: -1.2921, longitude: 36.8219, weight: 0.8 },
                    { latitude: -1.285, longitude: 36.814, weight: 0.6 },
                  ]}
                  showUserLocation={true}
                  showHeatmap={true}
                  height="h-96"
                />
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DashboardShell>
    </AuthGuard>
  )
}
