'use client';

import { useState, useEffect } from 'react';
import { Globe, Users, Signal, AlertTriangle, MapPin, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: MapPin, label: 'Locations', value: '5', change: '+2 this month' },
  { icon: Users, label: 'Reports', value: '523', change: '+47 today' },
  { icon: Signal, label: 'Avg Quality', value: '7.2/10', change: '+0.3 this week' },
  { icon: AlertTriangle, label: 'Active Alerts', value: '3', change: '2 resolved' },
];

const recentReports = [
  { location: 'Kibera', issue: 'Slow Internet', time: '2 hours ago', severity: 'medium' },
  { location: 'Mathare', issue: 'No Signal', time: '4 hours ago', severity: 'high' },
  { location: 'Mukuru', issue: 'High Cost', time: '6 hours ago', severity: 'low' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Simulate API call - replace with actual API client
        await new Promise(resolve => setTimeout(resolve, 1000));
        setDashboardData({ loaded: true });
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{borderColor: '#dda15e'}}></div>
          <p style={{color: '#fefae0'}}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
        <div className="text-center p-8 rounded-xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)'}}>
          <p className="text-lg mb-4" style={{color: '#fefae0'}}>Error loading dashboard</p>
          <p className="mb-4" style={{color: 'rgba(254, 250, 224, 0.8)'}}>{error}</p>
          <Button onClick={() => window.location.reload()} style={{background: '#bc6c25', color: '#fefae0'}}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
      {/* Header */}
      <header className="border-b" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', borderColor: 'rgba(254, 250, 224, 0.2)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Globe className="w-8 h-8" style={{color: '#dda15e'}} />
              <h1 className="text-xl font-bold" style={{color: '#fefae0'}}>SRCA Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button size="sm" style={{background: '#bc6c25', color: '#fefae0'}}>
                <Smartphone className="w-4 h-4 mr-2" />
                USSD: *123*1#
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 rounded-xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{color: 'rgba(254, 250, 224, 0.8)'}}>{stat.label}</p>
                  <p className="text-2xl font-bold mt-1" style={{color: '#fefae0'}}>{stat.value}</p>
                  <p className="text-xs mt-1" style={{color: '#dda15e'}}>{stat.change}</p>
                </div>
                <div className="p-3 rounded-lg" style={{background: 'rgba(221, 161, 94, 0.2)'}}>
                  <stat.icon className="w-6 h-6" style={{color: '#dda15e'}} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Reports */}
          <div className="p-6 rounded-xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
            <h3 className="text-lg font-semibold mb-4" style={{color: '#fefae0'}}>Recent Reports</h3>
            <div className="space-y-4">
              {recentReports.map((report, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg" style={{background: 'rgba(254, 250, 224, 0.05)'}}>
                  <div>
                    <p className="font-medium" style={{color: '#fefae0'}}>{report.location}</p>
                    <p className="text-sm" style={{color: 'rgba(254, 250, 224, 0.7)'}}>{report.issue}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs" style={{color: 'rgba(254, 250, 224, 0.6)'}}>{report.time}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      report.severity === 'high' ? 'bg-red-500/20 text-red-300' :
                      report.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-green-500/20 text-green-300'
                    }`}>
                      {report.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-6 rounded-xl" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
            <h3 className="text-lg font-semibold mb-4" style={{color: '#fefae0'}}>Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start" style={{background: 'rgba(221, 161, 94, 0.2)', color: '#fefae0', border: '1px solid rgba(221, 161, 94, 0.3)'}}>
                <MapPin className="w-4 h-4 mr-2" />
                View Coverage Map
              </Button>
              <Button className="w-full justify-start" style={{background: 'rgba(221, 161, 94, 0.2)', color: '#fefae0', border: '1px solid rgba(221, 161, 94, 0.3)'}}>
                <Signal className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button className="w-full justify-start" style={{background: 'rgba(221, 161, 94, 0.2)', color: '#fefae0', border: '1px solid rgba(221, 161, 94, 0.3)'}}>
                <Users className="w-4 h-4 mr-2" />
                Manage Alerts
              </Button>
            </div>

            <div className="mt-6 p-4 rounded-lg" style={{background: 'rgba(96, 108, 56, 0.2)', border: '1px solid rgba(96, 108, 56, 0.3)'}}>
              <h4 className="font-medium mb-2" style={{color: '#fefae0'}}>USSD Access</h4>
              <p className="text-sm mb-2" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
                Community members can report issues by dialing:
              </p>
              <p className="text-lg font-mono font-bold" style={{color: '#dda15e'}}>*123*1#</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}