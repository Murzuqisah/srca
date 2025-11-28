'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { BarChart3, MapPin, AlertCircle, FileText, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

interface DashboardSidebarProps {
  role: 'ngo' | 'government' | 'school' | 'community';
}

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const { logout } = useAuth();

  const menuItems = {
    ngo: [
      { icon: BarChart3, label: 'Dashboard', href: '/dashboard/ngo' },
      { icon: MapPin, label: 'Coverage Map', href: '/dashboard/ngo/map' },
      { icon: FileText, label: 'Reports', href: '/dashboard/ngo/reports' },
      { icon: AlertCircle, label: 'Alerts', href: '/dashboard/ngo/alerts' },
    ],
    government: [
      { icon: BarChart3, label: 'Dashboard', href: '/dashboard/government' },
      {
        icon: MapPin,
        label: 'Infrastructure',
        href: '/dashboard/government/infrastructure',
      },
      {
        icon: FileText,
        label: 'Projects',
        href: '/dashboard/government/projects',
      },
      {
        icon: AlertCircle,
        label: 'Reports',
        href: '/dashboard/government/reports',
      },
    ],
    school: [
      { icon: BarChart3, label: 'Dashboard', href: '/dashboard/school' },
      {
        icon: MapPin,
        label: 'Connectivity',
        href: '/dashboard/school/connectivity',
      },
      { icon: FileText, label: 'Usage', href: '/dashboard/school/usage' },
    ],
    community: [
      { icon: BarChart3, label: 'Dashboard', href: '/dashboard/community' },
      { icon: MapPin, label: 'My Area', href: '/dashboard/community/area' },
      {
        icon: FileText,
        label: 'My Reports',
        href: '/dashboard/community/reports',
      },
    ],
  };

  const items = menuItems[role];
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border p-4">
        <h1 className="text-xl font-bold text-primary">SRCA {roleLabel}</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild>
                <Link href={item.href} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t border-border p-4">
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-2 py-2 rounded hover:bg-secondary transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
