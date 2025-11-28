'use client';

import type React from 'react';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { MapPin, AlertCircle, Users, MessageSquare, Send } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button as UIButton } from '@/components/ui/button';
import { ConnectivityMap } from '@/components/connectivity-map';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Badge } from '@/components/ui/badge';

interface CommunityDashboardStats {
  area_name: string;
  signal_quality: string;
  nearby_reports: number;
  community_members: number;
  connectivity_data: Array<{ day: string; quality: number }>;
}

export default function CommunityDashboard() {
  const [stats, setStats] = useState<CommunityDashboardStats | null>(null);
  const [reportText, setReportText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setStats({
          area_name: 'Kibera, Nairobi',
          signal_quality: 'Moderate',
          nearby_reports: 12,
          community_members: 45,
          connectivity_data: [
            { day: 'Mon', quality: 60 },
            { day: 'Tue', quality: 65 },
            { day: 'Wed', quality: 70 },
            { day: 'Thu', quality: 68 },
            { day: 'Fri', quality: 75 },
            { day: 'Sat', quality: 72 },
            { day: 'Sun', quality: 70 },
          ],
        });
      } catch (error) {
        console.error('Failed to fetch community dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Submit report logic
    setReportText('');
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Excellent':
        return 'text-green-600';
      case 'Good':
        return 'text-green-500';
      case 'Moderate':
        return 'text-yellow-600';
      case 'Poor':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getQualityBadgeVariant = (quality: string) => {
    switch (quality) {
      case 'Excellent':
        return 'default';
      case 'Good':
        return 'secondary';
      case 'Moderate':
        return 'outline';
      case 'Poor':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Connectivity Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Community insights and connectivity reports
            </p>
          </div>
          <ThemeSwitcher />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-l-4 border-l-blue-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Your Area
                </p>
                <p className="text-lg font-bold mt-2">
                  {stats?.area_name || 'N/A'}
                </p>
                <Badge className="mt-3">Service Zone</Badge>
              </div>
              <div className="p-3 bg-blue-600/10 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-green-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Signal Quality
                </p>
                <p
                  className={`text-lg font-bold mt-2 ${getQualityColor(stats?.signal_quality || '')}`}
                >
                  {stats?.signal_quality || 'Unknown'}
                </p>
                <Badge
                  variant={getQualityBadgeVariant(stats?.signal_quality || '')}
                  className="mt-3"
                >
                  Real-time
                </Badge>
              </div>
              <div className="p-3 bg-green-600/10 rounded-lg">
                <AlertCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-amber-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Active Reports
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.nearby_reports || 0}
                </p>
                <Badge variant="outline" className="mt-3">
                  This week
                </Badge>
              </div>
              <div className="p-3 bg-amber-600/10 rounded-lg">
                <MessageSquare className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-l-purple-600 bg-card/50 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  Community Members
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats?.community_members || 0}
                </p>
                <Badge variant="secondary" className="mt-3">
                  Active
                </Badge>
              </div>
              <div className="p-3 bg-purple-600/10 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Coverage Map</TabsTrigger>
            <TabsTrigger value="report">Report</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Weekly Connectivity Trend
              </h2>
              <ChartContainer
                config={{
                  quality: {
                    label: 'Signal Quality (%)',
                    color: 'hsl(var(--chart-1))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats?.connectivity_data || []}>
                    <defs>
                      <linearGradient
                        id="colorQuality"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="var(--color-quality)"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="var(--color-quality)"
                          stopOpacity={0}
                        />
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
                      name="Quality"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Card>
          </TabsContent>

          <TabsContent value="map">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Your Area Coverage Map
              </h2>
              <ConnectivityMap
                connectivityData={[
                  { latitude: -1.2921, longitude: 36.8219, weight: 0.7 },
                  { latitude: -1.29, longitude: 36.82, weight: 0.75 },
                ]}
                showUserLocation={true}
                showHeatmap={true}
                height="h-96 md:h-[500px]"
              />
            </Card>
          </TabsContent>

          {/* Report Tab */}
          <TabsContent value="report">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Report a Connectivity Issue
              </h2>
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Issue Type</label>
                  <select className="w-full mt-2 px-3 py-2 border border-border rounded-lg bg-background">
                    <option>No Signal</option>
                    <option>Slow Internet</option>
                    <option>Network Outage</option>
                    <option>Intermittent Connection</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <textarea
                    className="w-full mt-2 px-3 py-2 border border-border rounded-lg bg-background resize-none"
                    rows={4}
                    placeholder="Describe the connectivity issue you're experiencing..."
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">
                    Location (Optional)
                  </label>
                  <Input
                    className="mt-2"
                    placeholder="Specific location where issue is occurring"
                  />
                </div>
                <UIButton
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Report
                </UIButton>
              </form>
            </Card>
          </TabsContent>

          {/* Community Reports Tab */}
          <TabsContent value="community">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                Recent Community Reports
              </h2>
              <div className="space-y-3">
                {[
                  {
                    title: 'No Signal in School Area',
                    author: 'John M.',
                    time: '2 hours ago',
                    votes: 12,
                  },
                  {
                    title: 'Slow Internet During Peak Hours',
                    author: 'Mary K.',
                    time: '5 hours ago',
                    votes: 8,
                  },
                  {
                    title: 'Network Outage Yesterday',
                    author: 'Ahmed H.',
                    time: '1 day ago',
                    votes: 15,
                  },
                ].map((report, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-start p-4 border border-border rounded-lg hover:bg-secondary/30 transition"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{report.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.author} • {report.time}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{report.votes}</p>
                      <p className="text-xs text-muted-foreground">votes</p>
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
