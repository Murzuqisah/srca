"use client"

export const dynamic = "force-dynamic"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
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
import { TrendingUp, MapPin, Building2, Target } from "lucide-react"

import { ConnectivityMap } from "@/components/connectivity-map"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { StatTile } from "@/components/dashboard/stat-tile"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { apiClient } from "@/lib/api-client"
import {
  mapGovernmentDashboardStats,
  type ApiCoverageTrendPoint,
  type ApiDashboardStats,
  type UiGovernmentDashboardStats,
} from "@/lib/api-adapters"

export default function GovernmentDashboard() {
  const [stats, setStats] = useState<UiGovernmentDashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboard, coverageTrend] = await Promise.all([
          apiClient.get<ApiDashboardStats>("/analytics/dashboard"),
          apiClient.get<ApiCoverageTrendPoint[]>("/analytics/coverage-trend"),
        ])
        setStats(
          mapGovernmentDashboardStats(dashboard, {
            budget_allocated: 4200000,
            infrastructure_data: [
              { name: "Fiber", value: 89 },
              { name: "4G Tower", value: 102 },
              { name: "Satellite", value: 43 },
            ],
            coverage_trend: coverageTrend,
          })
        )
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.error("Failed to fetch government dashboard data:", error)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const COLORS = ["#46d6c8", "#ffc46b", "#4aa3ff"]

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <AuthGuard requiredRole="government">
      <DashboardShell
        title="Government Oversight"
        subtitle="Infrastructure delivery, coverage targets, and policy progress"
        badge="Government"
        actions={
          <Button className="bg-cyan-500 text-white hover:bg-cyan-400">Publish Report</Button>
        }
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatTile
            title="Infrastructure Points"
            value={stats?.total_infrastructure || 0}
            helper="Active and planned"
            icon={Building2}
            tone="cyan"
          />
          <StatTile
            title="Coverage"
            value={`${stats?.coverage_percentage || 0}%`}
            helper="Target 70%"
            icon={MapPin}
            tone="emerald"
          />
          <StatTile
            title="Planned Projects"
            value={stats?.planned_projects || 0}
            helper="In pipeline"
            icon={Target}
            tone="amber"
          />
          <StatTile
            title="Budget Allocated"
            value={`$${(stats?.budget_allocated || 0).toLocaleString()}`}
            helper="FY 2025"
            icon={TrendingUp}
            tone="rose"
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8 space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Coverage Map</TabsTrigger>
            <TabsTrigger value="investment">Investment</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="dashboard-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Coverage Trend</p>
                  <h2 className="mt-2 text-lg font-semibold">Regional rollout</h2>
                </div>
                <Badge className="bg-white/10 text-cyan-100">Year to date</Badge>
              </div>
              <ChartContainer
                config={{
                  coverage: {
                    label: "Coverage",
                    color: "hsl(var(--chart-1))",
                  },
                  target: {
                    label: "Target",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="mt-6 h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats?.coverage_trend || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="coverage" stroke="var(--color-coverage)" name="Coverage" />
                    <Line type="monotone" dataKey="target" stroke="var(--color-target)" name="Target" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>

            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">Infrastructure Mix</h2>
              <ChartContainer
                config={{
                  value: {
                    label: "Assets",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="mt-6 h-[260px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.infrastructure_data || []}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {(stats?.infrastructure_data || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="map">
            <Card className="dashboard-card p-6">
              <h2 className="text-lg font-semibold">National Coverage Map</h2>
              <div className="mt-4">
                <ConnectivityMap
                  connectivityData={[
                    { latitude: -1.2921, longitude: 36.8219, weight: 0.7 },
                    { latitude: -0.0236, longitude: 37.9062, weight: 0.6 },
                  ]}
                  showUserLocation={false}
                  showHeatmap={true}
                  height="h-96 md:h-[500px]"
                />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="investment">
            <Card className="dashboard-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Investment Pipeline</h2>
                <Badge className="bg-white/10 text-cyan-100">FY 2025</Badge>
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p>Priority: Expand fiber backbone to 12 rural districts.</p>
                <p>Allocate additional mobile towers to high-density education zones.</p>
                <p>Coordinate with NGO partners for solar-powered relay stations.</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DashboardShell>
    </AuthGuard>
  )
}
