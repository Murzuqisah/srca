"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Building2,
  GraduationCap,
  Handshake,
  LayoutGrid,
  LogOut,
  ShieldCheck,
  Users,
} from "lucide-react"
import { authService } from "@/lib/auth"
import { apiClient } from "@/lib/api-client"

type NavItem = {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const defaultNav: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "Admin", href: "/dashboard/admin", icon: ShieldCheck },
  { label: "Government", href: "/dashboard/government", icon: Building2 },
  { label: "NGO", href: "/dashboard/ngo", icon: Handshake },
  { label: "School", href: "/dashboard/school", icon: GraduationCap },
  { label: "Community", href: "/dashboard/community", icon: Users },
]

type DashboardShellProps = {
  title: string
  subtitle?: string
  children: React.ReactNode
  badge?: string
  actions?: React.ReactNode
  navItems?: NavItem[]
  showLogout?: boolean
}

export function DashboardShell({
  title,
  subtitle,
  children,
  badge,
  actions,
  navItems = defaultNav,
  showLogout = true,
}: DashboardShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [apiStatus, setApiStatus] = useState<"unknown" | "up" | "down">("unknown")
  const [apiMessage, setApiMessage] = useState<string | null>(null)

  const handleLogout = async () => {
    await authService.logout()
    apiClient.clearCache()
    router.push("/")
  }

  useEffect(() => {
    let isMounted = true
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    const checkHealth = async () => {
      const controller = new AbortController()
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || window.location.origin

      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => controller.abort(), 4000)

      try {
        const response = await fetch(`${apiBaseUrl}/health`, { signal: controller.signal })
        if (!response.ok) throw new Error(`Health check failed: ${response.status}`)
        const data = await response.json().catch(() => null)
        if (isMounted) {
          setApiStatus("up")
          setApiMessage(data?.status ? `API ${data.status}` : null)
        }
      } catch {
        if (isMounted) {
          setApiStatus("down")
          setApiMessage("Unable to reach the SRCA API. Data may be stale.")
        }
      } finally {
        if (timeoutId) {
          clearTimeout(timeoutId)
          timeoutId = null
        }
      }
    }

    checkHealth()
    const intervalId = setInterval(checkHealth, 60000)

    return () => {
      isMounted = false
      clearInterval(intervalId)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div className="min-h-screen dashboard-surface text-foreground">
      <div className="absolute inset-0 dashboard-grid pointer-events-none" />
      <div className="relative">
        <div className="flex min-h-screen">
          <aside className="hidden lg:flex w-64 flex-col gap-6 border-r border-white/10 bg-black/40 backdrop-blur-xl px-6 py-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Activity className="h-5 w-5 text-black" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">SRCA</p>
                <p className="text-lg font-semibold">Connectivity Hub</p>
              </div>
            </div>

            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                      isActive
                        ? "bg-white/10 text-foreground shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                    )}
                  >
                    <Icon className={cn("h-5 w-5", isActive ? "text-cyan-300" : "text-muted-foreground")} />
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Network Status</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold">Stable</span>
                <span className="dashboard-chip text-emerald-200">99.2% uptime</span>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <header className="flex flex-col gap-6 border-b border-white/10 bg-black/30 px-6 py-6 backdrop-blur-xl lg:px-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">{title}</h1>
                    {badge && <Badge className="bg-cyan-500/20 text-cyan-100">{badge}</Badge>}
                  </div>
                  {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
                </div>
                <div className="flex items-center gap-3">
                  {actions}
                  <ThemeSwitcher />
                  {showLogout && (
                    <Button variant="outline" className="border-white/10 bg-white/5 text-foreground" onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  )}
                </div>
              </div>
              {apiStatus === "down" && (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                  <span className="font-semibold">API unavailable.</span>{" "}
                  {apiMessage || "Some live data may not load right now."}
                </div>
              )}
              {apiStatus === "up" && (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs text-emerald-100">
                  <span className="font-semibold">API online</span>
                  {apiMessage && <span className="text-emerald-200/90">{apiMessage}</span>}
                </div>
              )}
            </header>

            <main className="px-6 py-8 lg:px-10">{children}</main>
          </div>
        </div>
      </div>
    </div>
  )
}
