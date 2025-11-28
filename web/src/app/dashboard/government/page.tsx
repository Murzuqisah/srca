'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { TrendingUp, MapPin, Building2, Target } from 'lucide-react';

import { ConnectivityMap } from '@/components/connectivity-map';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Badge } from '@/components/ui/badge';

interface GovernmentDashboardStats {
  total_infrastructure: number;
  coverage_percentage: number;
  planned_projects: number;
  budget_allocated: number;
  infrastructure_data: Array<{ name: string; value: number }>;
  coverage_trend: Array<{ month: string; coverage: number; target: number }>;
}

export default function GovernmentDashboard() {
  const [stats, setStats] = useState<GovernmentDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        setStats({
          total_infrastructure: 234,
          coverage_percentage: 67,
          planned_projects: 12,
          budget_allocated: 4200000,
          infrastructure_data: [
            { name: 'Fiber', value: 89 },
            { name: '4G Tower', value: 102 },
            { name: 'Satellite', value: 43 },
          ],
          coverage_trend: [
            { month: 'Jan', coverage: 45, target: 50 },
            { month: 'Feb', coverage: 48, target: 55 },
            { month: 'Mar', coverage: 52, target: 60 },
            { month: 'Apr', coverage: 58, target: 65 },
            { month: 'May', coverage: 67, target: 70 },
          ],
        });
      } catch (error) {
        console.error('Failed to fetch government dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const COLORS = ['#a67c52', '#8d6e4c', '#735a3a'];

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">Government Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Infrastructure planning and connectivity goals
            </p>
          </div>
          <ThemeSwitcher />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-l-4 border-l-blue-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Infrastructure Points
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.total_infrastructure || 0}
                </p>
                <Badge className="mt-3">Active</Badge>
              </div>
              <div className="p-3 bg-blue-600/10 rounded-lg">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-green-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Coverage
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.coverage_percentage || 0}%
                </p>
                <div className="flex items-center gap-1 mt-3">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">Target: 70%</span>
                </div>
              </div>
              <div className="p-3 bg-green-600/10 rounded-lg">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-amber-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Planned Projects
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.planned_projects || 0}
                </p>
                <Badge variant="secondary" className="mt-3">
                  In Pipeline
                </Badge>
              </div>
              <div className="p-3 bg-amber-600/10 rounded-lg">
                <Target className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-purple-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Budget Allocated
                </p>
                <p className="text-2xl font-bold mt-2">
                  ${(stats?.budget_allocated || 0) / 1000000}M
                </p>
                <div className="flex items-center gap-1 mt-3">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">On track</span>
                </div>
              </div>
              <div className="p-3 bg-purple-600/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Infrastructure Map</TabsTrigger>
            <TabsTrigger value="infrastructure">Assets</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Coverage vs Target
                </h2>
                <ChartContainer
                  config={{
                    coverage: {
                      label: 'Current Coverage',
                      color: 'hsl(var(--chart-1))',
                    },
                    target: {
                      label: 'Target',
                      color: 'hsl(var(--chart-2))',
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stats?.coverage_trend || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="coverage"
                        stroke="var(--color-coverage)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        stroke="var(--color-target)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Infrastructure Distribution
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
                        data={stats?.infrastructure_data || []}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {(stats?.infrastructure_data || []).map(
                          (entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          )
                        )}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="map">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Infrastructure Deployment Map
              </h2>
              <ConnectivityMap
                connectivityData={[
                  { latitude: -1.2865, longitude: 36.8155, weight: 0.95 },
                  { latitude: -4.0383, longitude: 39.6682, weight: 0.78 },
                  { latitude: -0.3031, longitude: 36.0828, weight: 0.85 },
                ]}
                showUserLocation={true}
                showHeatmap={true}
                height="h-96 md:h-[500px]"
              />
            </Card>
          </TabsContent>

          {/* Infrastructure Tab */}
          <TabsContent value="infrastructure">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Infrastructure Assets
              </h2>
              <div className="space-y-3">
                {[
                  {
                    name: 'Nairobi Central Fiber',
                    type: 'Fiber',
                    status: 'Active',
                    coverage: '95%',
                  },
                  {
                    name: 'Mombasa 4G Tower',
                    type: '4G Tower',
                    status: 'Active',
                    coverage: '88%',
                  },
                  {
                    name: 'Kisumu Satellite',
                    type: 'Satellite',
                    status: 'Planned',
                    coverage: 'TBD',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-secondary/30 transition"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.type}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          item.status === 'Active' ? 'default' : 'outline'
                        }
                      >
                        {item.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.coverage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Planned Projects</h2>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  New Project
                </Button>
              </div>
              <div className="space-y-3">
                {[
                  {
                    title: 'Rural Fiber Expansion Phase 2',
                    budget: '2.5M',
                    timeline: '12 months',
                    status: 'In Planning',
                  },
                  {
                    title: '5G Deployment Urban Centers',
                    budget: '3.8M',
                    timeline: '18 months',
                    status: 'In Planning',
                  },
                  {
                    title: 'Backup Satellite Network',
                    budget: '1.2M',
                    timeline: '6 months',
                    status: 'Pending Approval',
                  },
                ].map((project, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-secondary/30 transition"
                  >
                    <div>
                      <p className="font-semibold">{project.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {project.timeline}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">${project.budget}</p>
                      <Badge variant="outline" className="mt-1">
                        {project.status}
                      </Badge>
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
