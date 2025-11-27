"use client"

import { useEffect, useState } from "react"
import { AlertCircle } from "lucide-react"

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsOnline(navigator.onLine)

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  if (!mounted || isOnline) {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-destructive text-destructive-foreground p-4 rounded-lg flex items-center gap-2 shadow-lg z-50 animate-in slide-in-from-bottom">
      <AlertCircle className="w-5 h-5 flex-shrink-0" />
      <div>
        <p className="font-semibold">You're offline</p>
        <p className="text-sm opacity-90">Some features may be limited until you reconnect</p>
      </div>
    </div>
  )
}
