'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { MapPin, TrendingUp, Users, AlertCircle, Plus } from 'lucide-react';

import { apiClient } from '@/lib/api-client';
import { ConnectivityMap } from '@/components/connectivity-map';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Badge } from '@/components/ui/badge';

interface NGODashboardStats {
  communities_served: number;
  reports_submitted: number;
  issues_resolved: number;
  coverage_improvement: number;
  heatmap_data: Array<{ x: number; y: number; z: number }>;
  trend_data: Array<{ month: string; reported: number; resolved: number }>;
}

export default function NGODashboard() {
  const [stats, setStats] = useState<NGODashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        const data = await apiClient.get<NGODashboardStats>(
          '/analytics/dashboard',
          token || undefined
        );
        setStats({
          communities_served: 24,
          reports_submitted: 156,
          issues_resolved: 89,
          coverage_improvement: 34,
          heatmap_data: [
            { x: -1.2921, y: 36.8219, z: 85 },
            { x: -1.2865, y: 36.8155, z: 72 },
            { x: -1.295, y: 36.83, z: 91 },
          ],
          trend_data: [
            { month: 'Jan', reported: 12, resolved: 8 },
            { month: 'Feb', reported: 15, resolved: 11 },
            { month: 'Mar', reported: 18, resolved: 14 },
            { month: 'Apr', reported: 22, resolved: 18 },
            { month: 'May', reported: 28, resolved: 24 },
          ],
        });
      } catch (error) {
        console.error('Failed to fetch NGO dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">NGO Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Community connectivity insights and reporting
            </p>
          </div>
          <ThemeSwitcher />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-l-4 border-l-primary bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Communities Served
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.communities_served || 0}
                </p>
                <div className="flex items-center gap-1 mt-3">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">
                    +5 new communities
                  </span>
                </div>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-amber-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Reports Submitted
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.reports_submitted || 0}
                </p>
                <Badge className="mt-3">This month</Badge>
              </div>
              <div className="p-3 bg-amber-600/10 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-green-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Issues Resolved
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.issues_resolved || 0}
                </p>
                <div className="flex items-center gap-1 mt-3">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">
                    +{Math.round((stats?.issues_resolved || 0) * 0.15)} this
                    week
                  </span>
                </div>
              </div>
              <div className="p-3 bg-green-600/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-blue-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Coverage Improvement
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.coverage_improvement || 0}%
                </p>
                <div className="flex items-center gap-1 mt-3">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">YoY growth</span>
                </div>
              </div>
              <div className="p-3 bg-blue-600/10 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="map">Coverage Map</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Issue Resolution Trend
                </h2>
                <ChartContainer
                  config={{
                    reported: {
                      label: 'Reported',
                      color: 'hsl(var(--chart-1))',
                    },
                    resolved: {
                      label: 'Resolved',
                      color: 'hsl(var(--chart-2))',
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats?.trend_data || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="reported" fill="var(--color-reported)" />
                      <Bar dataKey="resolved" fill="var(--color-resolved)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Resolution Rate</h2>
                <ChartContainer
                  config={{
                    resolved: {
                      label: 'Resolved %',
                      color: 'hsl(var(--chart-3))',
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stats?.trend_data || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="resolved"
                        stroke="var(--color-resolved)"
                        strokeWidth={2}
                        dot={{ fill: 'var(--color-resolved)', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="map">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Community Coverage Map
              </h2>
              <ConnectivityMap
                connectivityData={[
                  { latitude: -1.2921, longitude: 36.8219, weight: 0.85 },
                  { latitude: -1.2865, longitude: 36.8155, weight: 0.72 },
                  { latitude: -1.295, longitude: 36.83, weight: 0.91 },
                ]}
                showUserLocation={true}
                showHeatmap={true}
                height="h-96 md:h-[500px]"
              />
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Community Reports</h2>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  New Report
                </Button>
              </div>
              <div className="space-y-3">
                {[
                  {
                    title: 'No Signal in Kibera',
                    status: 'Resolved',
                    date: '2 days ago',
                    priority: 'High',
                  },
                  {
                    title: 'Slow Internet Speed',
                    status: 'In Progress',
                    date: '5 days ago',
                    priority: 'Medium',
                  },
                  {
                    title: 'Network Outage',
                    status: 'Open',
                    date: '1 week ago',
                    priority: 'High',
                  },
                ].map((report, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-secondary/30 transition"
                  >
                    <div>
                      <p className="font-semibold">{report.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{report.status}</p>
                      <p className="text-xs text-muted-foreground">
                        {report.priority}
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
