'use client';

import { useEffect, useState, useCallback, memo } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DashboardSkeleton } from '@/components/dashboard-skeleton';
import { AuthGuard } from '@/components/auth-guard';
import { apiClient } from '@/lib/api-client';
import { authService } from '@/lib/auth';
import {
  MapPin,
  TrendingUp,
  AlertCircle,
  Users,
  Zap,
  Activity,
} from 'lucide-react';

interface DashboardStats {
  total_locations: number;
  total_data_points: number;
  active_alerts: number;
  avg_signal_strength: number;
  top_providers: Array<{ provider: string; count: number }>;
  recent_reports: Array<{
    id: string;
    location: string;
    signal_strength: number;
    provider: string;
    timestamp: string;
  }>;
}

// Memoized stat card component
const StatCard = memo(
  ({
    icon: Icon,
    title,
    value,
    className = '',
  }: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    value: string | number;
    className?: string;
  }) => (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <Icon className={`w-8 h-8 ${className}`} />
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </Card>
  )
);

StatCard.displayName = 'StatCard';

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = useCallback(async () => {
    try {
      setError('');
      const data = await apiClient.get<DashboardStats>('/analytics/dashboard');
      setStats(data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = useCallback(async () => {
    await authService.logout();
    apiClient.clearCache();
    router.push('/');
  }, [router]);

  const handleNavigation = useCallback(
    (path: string) => {
      router.push(path);
    },
    [router]
  );

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border bg-background/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">SRCA Dashboard</h1>
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => handleNavigation('/dashboard/admin')}
              >
                Admin Panel
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={MapPin}
              title="Total Locations"
              value={stats?.total_locations || 0}
              className="text-primary"
            />
            <StatCard
              icon={TrendingUp}
              title="Data Points"
              value={stats?.total_data_points || 0}
              className="text-primary"
            />
            <StatCard
              icon={AlertCircle}
              title="Active Alerts"
              value={stats?.active_alerts || 0}
              className="text-destructive"
            />
            <StatCard
              icon={Zap}
              title="Avg Signal"
              value={`${stats?.avg_signal_strength || 0} dBm`}
              className="text-primary"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Providers */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Top Providers
              </h3>
              <div className="space-y-3">
                {stats?.top_providers?.map((provider, index) => (
                  <div
                    key={provider.provider}
                    className="flex justify-between items-center"
                  >
                    <span className="font-medium">{provider.provider}</span>
                    <Badge variant="secondary">{provider.count} reports</Badge>
                  </div>
                )) || (
                  <p className="text-muted-foreground">
                    No provider data available
                  </p>
                )}
              </div>
            </Card>

            {/* Recent Reports */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Recent Reports
              </h3>
              <div className="space-y-3">
                {stats?.recent_reports?.map((report) => (
                  <div
                    key={report.id}
                    className="flex justify-between items-start"
                  >
                    <div>
                      <p className="font-medium">{report.location}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.provider} • {report.signal_strength} dBm
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {new Date(report.timestamp).toLocaleDateString()}
                    </Badge>
                  </div>
                )) || (
                  <p className="text-muted-foreground">No recent reports</p>
                )}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col gap-2"
                onClick={() => handleNavigation('/dashboard/admin')}
              >
                <MapPin className="w-6 h-6" />
                <span>View Coverage Map</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col gap-2"
                onClick={() => handleNavigation('/dashboard/community')}
              >
                <Users className="w-6 h-6" />
                <span>Community Reports</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col gap-2"
                onClick={() => handleNavigation('/dashboard/government')}
              >
                <TrendingUp className="w-6 h-6" />
                <span>Analytics</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
