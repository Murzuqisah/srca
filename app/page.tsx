"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the actual landing page in the web directory
    router.push("/")
  }, [router])

  return null
}
