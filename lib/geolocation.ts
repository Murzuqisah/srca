// Geolocation and location utilities

export interface GeoLocation {
  latitude: number
  longitude: number
  accuracy: number
  altitude?: number
  altitudeAccuracy?: number
  heading?: number
  speed?: number
  timestamp: number
}

export interface ConnectivityData {
  id: string
  latitude: number
  longitude: number
  signalStrength: number // 0-100
  signalQuality: "excellent" | "good" | "fair" | "poor"
  bandwidth: number // Mbps
  latency: number // ms
  coverage: boolean
  provider: string
  timestamp: number
  region?: string
}

export interface NetworkRegion {
  id: string
  name: string
  latitude: number
  longitude: number
  radius: number // in meters
  signalStrength: number // 0-100
  coverage: number // percentage
  alerts: number
}

const GEOLOCATION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
}

export function getCurrentLocation(): Promise<GeoLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed } = position.coords
        resolve({
          latitude,
          longitude,
          accuracy,
          altitude,
          altitudeAccuracy,
          heading,
          speed,
          timestamp: position.timestamp,
        })
      },
      (error) => reject(error),
      GEOLOCATION_OPTIONS,
    )
  })
}

export function watchLocation(callback: (location: GeoLocation) => void): number {
  if (!navigator.geolocation) {
    throw new Error("Geolocation not supported")
  }

  return navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed } = position.coords
      callback({
        latitude,
        longitude,
        accuracy,
        altitude,
        altitudeAccuracy,
        heading,
        speed,
        timestamp: position.timestamp,
      })
    },
    (error) => console.error("Geolocation error:", error),
    GEOLOCATION_OPTIONS,
  )
}

export function stopWatchingLocation(watchId: number): void {
  if (navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId)
  }
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Radius of Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c // Distance in km
}

export function getSignalQuality(signalStrength: number): "excellent" | "good" | "fair" | "poor" {
  if (signalStrength >= 80) return "excellent"
  if (signalStrength >= 60) return "good"
  if (signalStrength >= 40) return "fair"
  return "poor"
}

export function getSignalColor(quality: string): string {
  const colors: Record<string, string> = {
    excellent: "#16a34a",
    good: "#eab308",
    fair: "#f97316",
    poor: "#ef4444",
  }
  return colors[quality] || "#94a3b8"
}
