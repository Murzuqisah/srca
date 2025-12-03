"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { BarChart3, Users, MapPin, AlertCircle, Settings, LogOut } from "lucide-react"
import Link from "next/link"
import { authService } from "@/lib/auth"

export function AdminSidebar() {
  const handleLogout = async () => {
    await authService.logout()
  }

  const menuItems = [
    { icon: BarChart3, label: "Dashboard", href: "/dashboard/admin" },
    { icon: Users, label: "Users", href: "/dashboard/admin/users" },
    { icon: MapPin, label: "Locations", href: "/dashboard/admin/locations" },
    { icon: AlertCircle, label: "Alerts", href: "/dashboard/admin/alerts" },
    { icon: Settings, label: "Settings", href: "/dashboard/admin/settings" },
  ]

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border p-4">
        <h1 className="text-xl font-bold text-primary">SRCA Admin</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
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
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-2 py-2 rounded hover:bg-secondary transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  )
}
