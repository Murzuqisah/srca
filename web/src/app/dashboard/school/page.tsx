'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Wifi, Activity, Clock, Zap, AlertCircle } from 'lucide-react';

import { ConnectivityMap } from '@/components/connectivity-map';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Badge } from '@/components/ui/badge';

interface SchoolDashboardStats {
  current_speed: number;
  signal_strength: number;
  uptime: number;
  latency: number;
  performance_data: Array<{ time: string; speed: number; signal: number }>;
  usage_data: Array<{ hour: string; users: number; bandwidth: number }>;
}

export default function SchoolDashboard() {
  const [stats, setStats] = useState<SchoolDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setStats({
          current_speed: 45,
          signal_strength: 82,
          uptime: 99.8,
          latency: 24,
          performance_data: [
            { time: '08:00', speed: 35, signal: 75 },
            { time: '09:00', speed: 42, signal: 78 },
            { time: '10:00', speed: 48, signal: 82 },
            { time: '11:00', speed: 52, signal: 85 },
            { time: '12:00', speed: 45, signal: 80 },
            { time: '13:00', speed: 38, signal: 76 },
          ],
          usage_data: [
            { hour: '08:00', users: 120, bandwidth: 15 },
            { hour: '09:00', users: 180, bandwidth: 28 },
            { hour: '10:00', users: 220, bandwidth: 42 },
            { hour: '11:00', users: 240, bandwidth: 55 },
            { hour: '12:00', users: 200, bandwidth: 38 },
            { hour: '13:00', users: 150, bandwidth: 22 },
          ],
        });
      } catch (error) {
        console.error('Failed to fetch school dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getSignalColor = (strength: number) => {
    if (strength >= 80) return 'text-green-600';
    if (strength >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSignalBadgeVariant = (strength: number) => {
    if (strength >= 80) return 'default';
    if (strength >= 60) return 'secondary';
    return 'destructive';
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              School Connectivity Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Real-time network performance monitoring
            </p>
          </div>
          <ThemeSwitcher />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-l-4 border-l-blue-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Internet Speed
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.current_speed || 0} Mbps
                </p>
                <Badge className="mt-3">Good</Badge>
              </div>
              <div className="p-3 bg-blue-600/10 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-green-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Signal Strength
                </p>
                <p
                  className={`text-3xl font-bold mt-2 ${getSignalColor(stats?.signal_strength || 0)}`}
                >
                  {stats?.signal_strength || 0}%
                </p>
                <Badge
                  variant={getSignalBadgeVariant(stats?.signal_strength || 0)}
                  className="mt-3"
                >
                  Excellent
                </Badge>
              </div>
              <div className="p-3 bg-green-600/10 rounded-lg">
                <Wifi className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-purple-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Uptime
                </p>
                <p className="text-3xl font-bold mt-2">{stats?.uptime || 0}%</p>
                <div className="flex items-center gap-1 mt-3">
                  <Activity className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">Stable</span>
                </div>
              </div>
              <div className="p-3 bg-purple-600/10 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-amber-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Latency
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.latency || 0}ms
                </p>
                <Badge variant="outline" className="mt-3">
                  Optimal
                </Badge>
              </div>
              <div className="p-3 bg-amber-600/10 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="map">Coverage Map</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
            <TabsTrigger value="status">History</TabsTrigger>
          </TabsList>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Today's Performance
              </h2>
              <ChartContainer
                config={{
                  speed: {
                    label: 'Speed (Mbps)',
                    color: 'hsl(var(--chart-1))',
                  },
                  signal: {
                    label: 'Signal (%)',
                    color: 'hsl(var(--chart-2))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats?.performance_data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="speed"
                      stroke="var(--color-speed)"
                      strokeWidth={2}
                      name="Speed"
                    />
                    <Line
                      type="monotone"
                      dataKey="signal"
                      stroke="var(--color-signal)"
                      strokeWidth={2}
                      name="Signal"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="map">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                School Network Coverage
              </h2>
              <ConnectivityMap
                connectivityData={[
                  { latitude: -1.3521, longitude: 36.7784, weight: 0.82 },
                  { latitude: -1.3522, longitude: 36.7785, weight: 0.88 },
                ]}
                showUserLocation={true}
                showHeatmap={true}
                height="h-96 md:h-[500px]"
              />
            </Card>
          </TabsContent>

          {/* Usage Analytics Tab */}
          <TabsContent value="usage">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Connected Users</h2>
                <ChartContainer
                  config={{
                    users: {
                      label: 'Users',
                      color: 'hsl(var(--chart-1))',
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats?.usage_data || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="users"
                        fill="var(--color-users)"
                        name="Users"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Bandwidth Usage</h2>
                <ChartContainer
                  config={{
                    bandwidth: {
                      label: 'Bandwidth (GB)',
                      color: 'hsl(var(--chart-2))',
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stats?.usage_data || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="bandwidth"
                        stroke="var(--color-bandwidth)"
                        strokeWidth={2}
                        name="Bandwidth"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>
            </div>
          </TabsContent>

          {/* Status History Tab */}
          <TabsContent value="status">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Recent Network Events
              </h2>
              <div className="space-y-3">
                {[
                  {
                    type: 'success',
                    title: 'Network Stable',
                    time: '2 hours ago',
                    description: 'All systems operating normally',
                  },
                  {
                    type: 'warning',
                    title: 'Signal Fluctuation',
                    time: '4 hours ago',
                    description:
                      'Temporary signal drops detected but recovered',
                  },
                  {
                    type: 'info',
                    title: 'Speed Test Completed',
                    time: '6 hours ago',
                    description: 'Average speed: 45 Mbps',
                  },
                ].map((event, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-3 border border-border rounded-lg hover:bg-secondary/30 transition"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                    <div className="flex-1">
                      <p className="font-semibold">{event.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {event.time}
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
  );
}
