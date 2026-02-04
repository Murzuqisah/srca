"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, Loader2, CheckCircle, MapPin } from "lucide-react"
import { authService } from "@/lib/auth"

type UserRole = "admin" | "ngo" | "government" | "school" | "community"

interface LocationData {
  latitude: number | null
  longitude: number | null
  accuracy: number | null
  address: string | null
  status: "idle" | "requesting" | "active" | "error"
  error: string | null
}

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    organization: "",
    role: "" as UserRole,
    region: "",
  })
  const [locationData, setLocationData] = useState<LocationData>({
    latitude: null,
    longitude: null,
    accuracy: null,
    address: null,
    status: "idle",
    error: null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [locationWatchId, setLocationWatchId] = useState<number | null>(null)

  useEffect(() => {
    requestGeolocation()

    return () => {
      // Cleanup: Stop watching location on unmount
      if (locationWatchId !== null) {
        navigator.geolocation.clearWatch(locationWatchId)
      }
    }
  }, [])

  const requestGeolocation = () => {
    if (!("geolocation" in navigator)) {
      setLocationData((prev) => ({
        ...prev,
        status: "error",
        error: "Geolocation is not supported by your browser",
      }))
      return
    }

    setLocationData((prev) => ({ ...prev, status: "requesting" }))

    // Request one-time location
    const id = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        setLocationData((prev) => ({
          ...prev,
          latitude,
          longitude,
          accuracy,
          status: "active",
          error: null,
        }))

        // Try to get address from coordinates using reverse geocoding
        reverseGeocode(latitude, longitude)
      },
      (err) => {
        setLocationData((prev) => ({
          ...prev,
          status: "error",
          error: err.message || "Failed to access location",
        }))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    )

    setLocationWatchId(id)
  }

  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
      const data = await response.json()
      setLocationData((prev) => ({
        ...prev,
        address: data.address?.city || data.address?.town || data.address?.village || "Unknown location",
      }))
    } catch (err) {
      // Silently fail - we have coordinates which is enough
      if (process.env.NODE_ENV === "development") {
        console.info("[signup] Reverse geocoding failed, continuing with coordinates only")
      }
    }
  }

  const roles: { value: UserRole; label: string }[] = [
    { value: "admin", label: "System Administrator" },
    { value: "ngo", label: "NGO Representative" },
    { value: "government", label: "Government Official" },
    { value: "school", label: "School Representative" },
    { value: "community", label: "Community Member" },
  ]

  const regions = ["East Africa", "West Africa", "Central Africa", "Southern Africa", "North Africa"]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.firstName || !formData.lastName) {
      setError("Please fill in all required fields")
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return false
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters")
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!validateForm()) return

    setLoading(true)

    try {
      await authService.register({
        email: formData.email,
        username: formData.email.split("@")[0],
        password: formData.password,
        full_name: `${formData.firstName} ${formData.lastName}`,
        role: formData.role,
        location: {
          latitude: locationData.latitude,
          longitude: locationData.longitude,
          accuracy: locationData.accuracy,
          address: locationData.address,
        },
      })

      setSuccess(true)
      setTimeout(() => {
        router.push("/auth/login")
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen auth-surface flex flex-col">
        <div className="border-b border-white/10 bg-black/30 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <Link href="/" className="text-2xl font-semibold text-white">
              SRCA
            </Link>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <Card className="w-full max-w-md p-8 text-center dashboard-card">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Account Created!</h2>
            <p className="text-muted-foreground mb-4">
              Your account has been successfully created. Redirecting to login...
            </p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen auth-surface flex flex-col">
      <div className="border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link href="/" className="text-2xl font-semibold text-white">
            SRCA
          </Link>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <Card className="w-full max-w-2xl p-8 dashboard-card">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
            <p className="text-muted-foreground">Join SRCA to start mapping connectivity</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <div
            className={`mb-6 p-4 rounded-lg flex gap-3 ${
              locationData.status === "active"
                ? "bg-green-500/10 border border-green-500"
                : locationData.status === "error"
                  ? "bg-amber-500/10 border border-amber-500"
                  : "bg-cyan-500/10 border border-cyan-500"
            }`}
          >
            <MapPin
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                locationData.status === "active"
                  ? "text-green-500"
                  : locationData.status === "error"
                    ? "text-amber-500"
                    : "text-cyan-500"
              }`}
            />
            <div className="text-sm">
              {locationData.status === "active" && (
                <>
                  <p className="font-semibold text-green-700 dark:text-green-400">Location Detected</p>
                  <p className="text-green-600 dark:text-green-300">
                    {locationData.address ||
                      `${locationData.latitude?.toFixed(4)}, ${locationData.longitude?.toFixed(4)}`}
                  </p>
                </>
              )}
              {locationData.status === "requesting" && (
                <>
                  <p className="font-semibold text-cyan-700 dark:text-cyan-300">Detecting Location...</p>
                  <p className="text-cyan-600 dark:text-cyan-200">
                    Requesting access to your location for connectivity tracking
                  </p>
                </>
              )}
              {locationData.status === "error" && (
                <>
                  <p className="font-semibold text-amber-700 dark:text-amber-400">Location Access Denied</p>
                  <p className="text-amber-600 dark:text-amber-300">{locationData.error}</p>
                  <button
                    onClick={requestGeolocation}
                    className="text-amber-700 dark:text-amber-400 underline mt-1 text-xs font-semibold"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name*</Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name*</Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  required
                  className="mt-2"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address*</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
                className="mt-2"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="role">User Role*</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="region">Region*</Label>
                <Select value={formData.region} onValueChange={(value) => handleInputChange("region", value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                placeholder="Your organization name"
                value={formData.organization}
                onChange={(e) => handleInputChange("organization", e.target.value)}
                className="mt-2"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password">Password*</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm Password*</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  required
                  className="mt-2"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-500 text-white hover:bg-cyan-400"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-cyan-200 font-semibold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
