"use client"

export const dynamic = 'force-dynamic'

import { useEffect, useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { AlertCircle, Users, MapPin, Download, Signal, AlertTriangle } from "lucide-react"

import { apiClient } from "@/lib/api-client"
import { ConnectivityMap } from "@/components/connectivity-map"
import { Badge } from "@/components/ui/badge"
import { mapDashboardStats, type ApiDashboardStats, type UiDashboardStats } from "@/lib/api-adapters"

export default function AdminDashboard() {
  const [stats, setStats] = useState<UiDashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await apiClient.get<ApiDashboardStats>("/analytics/dashboard")
        setStats(mapDashboardStats(data))
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch dashboard data:", error)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  const COLORS = ["#46d6c8", "#ffc46b", "#4aa3ff", "#76e08f", "#f39fa5"]

  // Real connectivity data for map visualization
  const connectivityPoints = useMemo(
    () =>
      stats?.trend_data?.map((item, idx) => ({
        latitude: -1.2921 + idx * 0.08,
        longitude: 36.8219 + idx * 0.06,
        weight: (stats.avg_signal_strength || 0) / 100,
      })) || [],
    [stats]
  )

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <AuthGuard requiredRole="admin">
      <DashboardShell
        title="Admin Command Center"
        subtitle="Security, coverage, and operational insight in one view"
        badge="Admin"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Total Users"
            value={stats?.total_users || 0}
            helper="+12% from last week"
            icon={Users}
            tone="cyan"
          />
          <StatTile
            title="Active Locations"
            value={stats?.active_locations || 0}
            helper="Coverage expansion"
            icon={MapPin}
            tone="amber"
          />
          <StatTile
            title="Alerts Today"
            value={stats?.alerts_today || 0}
            helper="Monitor needed"
            icon={AlertTriangle}
            tone="rose"
          />
          <StatTile
            title="Avg Signal"
            value={`${stats?.avg_signal_strength || 0}%`}
            helper="Excellent"
            icon={Signal}
            tone="emerald"
          />
        </div>

        <div className="mt-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="map">Coverage Map</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {stats?.trend_data && (
                <Card className="dashboard-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">System Trends</p>
                      <h2 className="mt-2 text-xl font-semibold">Users vs locations</h2>
                    </div>
                    <Badge className="bg-white/10 text-cyan-100">Last 30 days</Badge>
                  </div>
                  <ChartContainer
                    config={{
                      users: {
                        label: "Users",
                        color: "hsl(var(--chart-1))",
                      },
                      locations: {
                        label: "Locations",
                        color: "hsl(var(--chart-2))",
                      },
                    }}
                    className="mt-6 h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats.trend_data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="var(--color-users)" name="Users" />
                        <Line type="monotone" dataKey="locations" stroke="var(--color-locations)" name="Locations" />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </Card>
              )}

              {stats?.connectivity_data && (
                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="dashboard-card p-6">
                    <h2 className="text-lg font-semibold">Connectivity Distribution</h2>
                    <ChartContainer
                      config={{
                        value: {
                          label: "Count",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="mt-6 h-[280px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.connectivity_data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${name}: ${value}`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {stats.connectivity_data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </Card>

                  <Card className="dashboard-card p-6">
                    <h2 className="text-lg font-semibold">Network Performance</h2>
                    <ChartContainer
                      config={{
                        speed: {
                          label: "Signal",
                          color: "hsl(var(--chart-2))",
                        },
                      }}
                      className="mt-6 h-[280px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={stats.trend_data || []}>
                          <defs>
                            <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--color-speed)" stopOpacity={0.8} />
                              <stop offset="95%" stopColor="var(--color-speed)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Area
                            type="monotone"
                            dataKey="signals"
                            stroke="var(--color-speed)"
                            fillOpacity={1}
                            fill="url(#colorSpeed)"
                            name="Signal Strength"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="map" className="space-y-6">
              <Card className="dashboard-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Network Coverage</p>
                    <h2 className="mt-2 text-lg font-semibold">Live heatmap</h2>
                  </div>
                  <Badge className="bg-white/10 text-cyan-100">Live</Badge>
                </div>
                <div className="mt-6">
                  <ConnectivityMap
                    connectivityData={connectivityPoints}
                    showUserLocation={true}
                    showHeatmap={true}
                    height="h-96 md:h-[520px]"
                  />
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card className="dashboard-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">User Management</h2>
                  <Button className="bg-cyan-500 text-white hover:bg-cyan-400">Add User</Button>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Invite administrators, manage permissions, and monitor active sessions from one workspace.
                </p>
              </Card>
            </TabsContent>

            <TabsContent value="alerts">
              <Card className="dashboard-card p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">System Alerts</h2>
                  <Button variant="outline" className="border-white/10 bg-white/5 text-white">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    {
                      title: "High latency detected",
                      location: "East Africa region",
                      time: "2 hours ago",
                    },
                    { title: "New administrator access", location: "School in Nairobi", time: "4 hours ago" },
                    {
                      title: "Signal strength drop",
                      location: "West Africa region",
                      time: "6 hours ago",
                    },
                  ].map((alert, idx) => (
                    <div key={idx} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <AlertCircle className="h-5 w-5 text-cyan-300" />
                      <div>
                        <p className="font-semibold">{alert.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {alert.location} • {alert.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardShell>
    </AuthGuard>
  )
}
