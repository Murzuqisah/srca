'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Activity,
  Users,
  Radio,
  MapPin,
  AlertTriangle,
  Wifi,
  Signal,
} from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';
import { StatusIndicator } from '@/components/ui/status-indicator';
import { DataChart } from '@/components/ui/data-chart';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const mockData = [
  { time: '00:00', coverage: 65, users: 120, signal: 75 },
  { time: '04:00', coverage: 68, users: 95, signal: 78 },
  { time: '08:00', coverage: 72, users: 180, signal: 80 },
  { time: '12:00', coverage: 75, users: 250, signal: 82 },
  { time: '16:00', coverage: 73, users: 220, signal: 79 },
  { time: '20:00', coverage: 70, users: 190, signal: 77 },
];

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
    } else {
      setMounted(true);
    }
  }, [router]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Network Monitoring</h1>
              <p className="text-sm text-slate-400">Real-time connectivity dashboard</p>
            </div>
            <div className="flex items-center gap-4">
              <StatusIndicator status="online" label="System Online" />
              <button className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors">
                Settings
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Network Coverage"
            value="72%"
            change={5.2}
            trend="up"
            icon={Radio}
            color="blue"
            subtitle="Last 24 hours"
          />
          <MetricCard
            title="Active Users"
            value="1,247"
            change={12.5}
            trend="up"
            icon={Users}
            color="green"
            subtitle="Currently connected"
          />
          <MetricCard
            title="Signal Strength"
            value="82 dBm"
            change={3.1}
            trend="up"
            icon={Signal}
            color="purple"
            subtitle="Average strength"
          />
          <MetricCard
            title="Active Alerts"
            value="3"
            change={-25}
            trend="down"
            icon={AlertTriangle}
            color="amber"
            subtitle="Requires attention"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <DataChart title="Coverage Trend" subtitle="24-hour network coverage">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="coverageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E293B',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="coverage"
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  fill="url(#coverageGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </DataChart>

          <DataChart title="User Activity" subtitle="Connected users over time">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E293B',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </DataChart>
        </div>

        {/* Signal Strength Chart */}
        <div className="mb-8">
          <DataChart title="Signal Strength Distribution" subtitle="By region">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E293B',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="signal" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </DataChart>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button className="p-6 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50 transition-colors text-left group">
            <MapPin className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-white mb-1">View Coverage Map</h3>
            <p className="text-sm text-slate-400">Interactive network coverage visualization</p>
          </button>

          <button className="p-6 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50 transition-colors text-left group">
            <Activity className="w-8 h-8 text-emerald-400 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-white mb-1">Analytics Report</h3>
            <p className="text-sm text-slate-400">Detailed network performance metrics</p>
          </button>

          <button className="p-6 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50 transition-colors text-left group">
            <Wifi className="w-8 h-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-white mb-1">Network Settings</h3>
            <p className="text-sm text-slate-400">Configure network parameters</p>
          </button>
        </div>
      </main>
    </div>
  );
}
