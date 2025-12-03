"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authService } from '@/lib/auth'

export function DashboardRouter() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const redirectToDashboard = () => {
      if (!authService.isAuthenticated()) {
        router.push('/auth/login')
        return
      }

      // Default to main dashboard
      router.push('/dashboard')
      setIsLoading(false)
    }

    redirectToDashboard()
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return null
}
