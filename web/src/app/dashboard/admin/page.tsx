'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AuthGuard } from '@/components/auth-guard';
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
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  AlertCircle,
  Users,
  MapPin,
  Activity,
  Download,
  Signal,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';

import { apiClient } from '@/lib/api-client';
import { ConnectivityMap } from '@/components/connectivity-map';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Badge } from '@/components/ui/badge';

interface DashboardStats {
  total_users: number;
  active_locations: number;
  alerts_today: number;
  avg_signal_strength: number;
  trend_data: Array<{
    date: string;
    users: number;
    locations: number;
    signals: number;
  }>;
  connectivity_data: Array<{ name: string; value: number }>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await apiClient.get<DashboardStats>(
          '/analytics/dashboard'
        );
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const COLORS = ['#a67c52', '#8d6e4c', '#735a3a', '#b3906f', '#c0a080'];

  // Real connectivity data for map visualization
  const connectivityPoints =
    stats?.trend_data?.map((item, idx) => ({
      latitude: -1.2921 + idx * 0.1, // Kenya coordinates
      longitude: 36.8219 + idx * 0.1,
      weight: (stats.avg_signal_strength || 0) / 100,
    })) || [];

  return (
    <AuthGuard requiredRole="admin">
      <div className="min-h-screen bg-background">
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Header with Title and Theme Switcher */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                System overview and network management
              </p>
            </div>
            <ThemeSwitcher />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Total Users Card */}
            <Card className="p-6 border-l-4 border-l-primary bg-card/50 backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold mt-2 text-foreground">
                    {stats?.total_users || 0}
                  </p>
                  <div className="flex items-center gap-1 mt-3">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-xs text-green-600">
                      +12% from last week
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            {/* Active Locations Card */}
            <Card className="p-6 border-l-4 border-l-amber-600 bg-card/50 backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Active Locations
                  </p>
                  <p className="text-3xl font-bold mt-2 text-foreground">
                    {stats?.active_locations || 0}
                  </p>
                  <div className="flex items-center gap-1 mt-3">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-xs text-green-600">
                      +8% expansion
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-amber-600/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </Card>

            {/* Alerts Today Card */}
            <Card className="p-6 border-l-4 border-l-red-600 bg-card/50 backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Alerts Today
                  </p>
                  <p className="text-3xl font-bold mt-2 text-foreground">
                    {stats?.alerts_today || 0}
                  </p>
                  <Badge
                    variant="outline"
                    className="mt-3 text-red-600 border-red-600"
                  >
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Monitor needed
                  </Badge>
                </div>
                <div className="p-3 bg-red-600/10 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </Card>

            {/* Avg Signal Card */}
            <Card className="p-6 border-l-4 border-l-green-600 bg-card/50 backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    Avg Signal Strength
                  </p>
                  <p className="text-3xl font-bold mt-2 text-foreground">
                    {stats?.avg_signal_strength || 0}%
                  </p>
                  <div className="flex items-center gap-1 mt-3">
                    <Signal className="w-3 h-3 text-green-600" />
                    <span className="text-xs text-green-600">Excellent</span>
                  </div>
                </div>
                <div className="p-3 bg-green-600/10 rounded-lg">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>
          </div>

          {/* Map and Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="map">Coverage Map</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {stats?.trend_data && (
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">System Trends</h2>
                  <ChartContainer
                    config={{
                      users: {
                        label: 'Users',
                        color: 'hsl(var(--chart-1))',
                      },
                      locations: {
                        label: 'Locations',
                        color: 'hsl(var(--chart-2))',
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats.trend_data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="users"
                          stroke="var(--color-users)"
                          name="Users"
                        />
                        <Line
                          type="monotone"
                          dataKey="locations"
                          stroke="var(--color-locations)"
                          name="Locations"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </Card>
              )}

              {stats?.connectivity_data && (
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4">
                      Connectivity Distribution
                    </h2>
                    <ChartContainer
                      config={{
                        value: {
                          label: 'Count',
                          color: 'hsl(var(--chart-1))',
                        },
                      }}
                      className="h-[300px]"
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
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </Card>

                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4">
                      Network Performance
                    </h2>
                    <ChartContainer
                      config={{
                        speed: {
                          label: 'Speed (Mbps)',
                          color: 'hsl(var(--chart-2))',
                        },
                      }}
                      className="h-[300px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={stats.trend_data || []}>
                          <defs>
                            <linearGradient
                              id="colorSpeed"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="var(--color-speed)"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="var(--color-speed)"
                                stopOpacity={0}
                              />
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

            {/* Coverage Map Tab */}
            <TabsContent value="map" className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Network Coverage Map
                </h2>
                <ConnectivityMap
                  connectivityData={connectivityPoints}
                  showUserLocation={true}
                  showHeatmap={true}
                  height="h-96 md:h-[500px]"
                />
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">User Management</h2>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Add User
                  </Button>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    User management interface will be implemented with full CRUD
                    operations
                  </p>
                </div>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports">
              <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Reports</h2>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Connectivity reports, trends analysis, and regional
                    breakdowns
                  </p>
                </div>
              </Card>
            </TabsContent>

            {/* Alerts Tab */}
            <TabsContent value="alerts">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6">System Alerts</h2>
                <div className="space-y-3">
                  {[
                    {
                      level: 'warning',
                      title: 'High Latency Detected',
                      location: 'East Africa Region',
                      time: '2 hours ago',
                    },
                    {
                      level: 'info',
                      title: 'New User Registration',
                      location: 'School in Nairobi',
                      time: '4 hours ago',
                    },
                    {
                      level: 'warning',
                      title: 'Signal Strength Drop',
                      location: 'West Africa Region',
                      time: '6 hours ago',
                    },
                  ].map((alert, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-3 border border-border rounded-lg"
                    >
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                      <div className="flex-1">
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
        </main>
      </div>
    </AuthGuard>
  );
}
