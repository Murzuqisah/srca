"use client"

import { useEffect, useState } from "react"

export const dynamic = "force-dynamic"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { MapPin, TrendingUp, Users, AlertCircle, Plus } from "lucide-react"

import { apiClient } from "@/lib/api-client"
import { ConnectivityMap } from "@/components/connectivity-map"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { mapNgoDashboardStats, type ApiDashboardStats, type UiNgoDashboardStats } from "@/lib/api-adapters"

export default function NGODashboard() {
  const [stats, setStats] = useState<UiNgoDashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await apiClient.get<ApiDashboardStats>("/analytics/dashboard")
        setStats(
          mapNgoDashboardStats(data, {
            heatmap_data: [
              { x: -1.2921, y: 36.8219, z: 85 },
              { x: -1.2865, y: 36.8155, z: 72 },
              { x: -1.295, y: 36.83, z: 91 },
            ],
            trend_data: [
              { month: "Jan", reported: 12, resolved: 8 },
              { month: "Feb", reported: 15, resolved: 11 },
              { month: "Mar", reported: 18, resolved: 14 },
              { month: "Apr", reported: 22, resolved: 18 },
              { month: "May", reported: 28, resolved: 24 },
            ],
          })
        )
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch NGO dashboard data:", error)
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
    <AuthGuard requiredRole="ngo">
      <DashboardShell
        title="NGO Impact Center"
        subtitle="Community progress, resolution velocity, and field operations"
        badge="NGO"
        actions={
          <Button className="bg-cyan-500 text-white hover:bg-cyan-400">
            <Plus className="mr-2 h-4 w-4" />
            New Initiative
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Communities Served"
            value={stats?.communities_served || 0}
            helper="+5 new communities"
            icon={Users}
            tone="cyan"
          />
          <StatTile
            title="Reports Submitted"
            value={stats?.reports_submitted || 0}
            helper="This month"
            icon={AlertCircle}
            tone="amber"
          />
          <StatTile
            title="Issues Resolved"
            value={stats?.issues_resolved || 0}
            helper="+15% resolved"
            icon={TrendingUp}
            tone="emerald"
          />
          <StatTile
            title="Coverage Improvement"
            value={`${stats?.coverage_improvement || 0}%`}
            helper="Signal uplift"
            icon={MapPin}
            tone="rose"
          />
        </div>

        <Tabs defaultValue="overview" className="mt-8 space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Impact Map</TabsTrigger>
            <TabsTrigger value="initiatives">Initiatives</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Reports vs Resolutions</h2>
              <ChartContainer
                config={{
                  reported: { label: "Reported", color: "hsl(var(--chart-1))" },
                  resolved: { label: "Resolved", color: "hsl(var(--chart-2))" },
                }}
                className="mt-6 h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats?.trend_data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="reported" stroke="var(--color-reported)" name="Reported" />
                    <Line type="monotone" dataKey="resolved" stroke="var(--color-resolved)" name="Resolved" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>

            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Resolution Velocity</h2>
              <ChartContainer
                config={{
                  reported: { label: "Reported", color: "hsl(var(--chart-1))" },
                  resolved: { label: "Resolved", color: "hsl(var(--chart-2))" },
                }}
                className="mt-6 h-[280px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.trend_data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="reported" fill="var(--color-reported)" name="Reported" />
                    <Bar dataKey="resolved" fill="var(--color-resolved)" name="Resolved" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="map">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Impact Heatmap</h2>
              <div className="mt-4">
                <ConnectivityMap
                  connectivityData={[
                    { latitude: -1.2921, longitude: 36.8219, weight: 0.8 },
                    { latitude: -1.2865, longitude: 36.8155, weight: 0.6 },
                    { latitude: -1.295, longitude: 36.83, weight: 0.7 },
                  ]}
                  showUserLocation={false}
                  showHeatmap={true}
                  height="h-96 md:h-[500px]"
                />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="initiatives">
            <Card className="dashboard-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Active Initiatives</h2>
                <Badge className="bg-white/10 text-cyan-100">4 active</Badge>
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p>Connectivity kits deployment in West Kenya.</p>
                <p>Teacher training for network diagnostics.</p>
                <p>Community co-op for solar backup stations.</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DashboardShell>
    </AuthGuard>
  )
}
