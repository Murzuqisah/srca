"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { getCurrentLocation } from "@/lib/geolocation"
import { Card } from "@/components/ui/card"
import { AlertCircle, MapPin, Wifi, Signal } from "lucide-react"

declare global {
  interface Window {
    L: any
  }
}

interface CellTower {
  id: string
  name: string
  latitude: number
  longitude: number
  provider: string
  signal_strength: number
  coverage_radius: number
  technology: string
  bandwidth: number
}

interface ConnectivityMapProps {
  connectivityData?: CellTower[]
  userLocation?: { latitude: number; longitude: number }
  onLocationChange?: (location: { latitude: number; longitude: number }) => void
  showUserLocation?: boolean
  showHeatmap?: boolean
  interactive?: boolean
  height?: string
}

export function ConnectivityMap({
  connectivityData = [],
  userLocation,
  onLocationChange,
  showUserLocation = true,
  showHeatmap = true,
  interactive = true,
  height = "h-96",
}: ConnectivityMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [currentLocation, setCurrentLocation] = useState(userLocation)
  const [error, setError] = useState<string | null>(null)
  const [towers, setTowers] = useState<CellTower[]>(connectivityData)
  const markersRef = useRef<Map<string, any>>(new Map())
  const userMarkerRef = useRef<any>(null)

  // Load Leaflet scripts
  useEffect(() => {
    const loadLeaflet = async () => {
      if (window.L) {
        setMounted(true)
        return
      }

      // Load Leaflet CSS
      const leafletCSS = document.createElement("link")
      leafletCSS.rel = "stylesheet"
      leafletCSS.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      document.head.appendChild(leafletCSS)

      // Load Leaflet JS
      const leafletScript = document.createElement("script")
      leafletScript.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
      leafletScript.async = true
      leafletScript.onload = () => setMounted(true)
      document.body.appendChild(leafletScript)
    }

    loadLeaflet()
  }, [])

  // Fetch cell tower data from API
  useEffect(() => {
    const fetchTowerData = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/map/towers`)
        if (response.ok) {
          const data = await response.json()
          setTowers(data.towers || [])
        }
      } catch (err) {
        console.error("Failed to fetch tower data:", err)
      }
    }

    if (showHeatmap) {
      fetchTowerData()
    }
  }, [showHeatmap])

  // Initialize map
  useEffect(() => {
    if (!mounted || !mapContainer.current || map.current) return

    const L = window.L
    if (!L) return

    try {
      map.current = L.map(mapContainer.current).setView([0, 20], 4)

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map.current)

      // Get user location
      if (showUserLocation) {
        getCurrentLocation()
          .then((location) => {
            setCurrentLocation({ latitude: location.latitude, longitude: location.longitude })
            onLocationChange?.({ latitude: location.latitude, longitude: location.longitude })

            if (map.current) {
              map.current.setView([location.latitude, location.longitude], 12)
            }
          })
          .catch((err) => {
            console.error("Geolocation error:", err)
            setError("Unable to access your location")
          })
      }

      // Add cell towers as markers
      if (towers.length > 0) {
        towers.forEach((tower) => {
          addTowerMarker(tower, L)
        })
      }
    } catch (err) {
      console.error("Map initialization error:", err)
      setError("Failed to initialize map")
    }

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [mounted, showUserLocation, towers, onLocationChange, showHeatmap])

  // Update user location marker
  useEffect(() => {
    if (!map.current || !currentLocation || !showUserLocation) return

    const L = window.L
    if (!L) return

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([currentLocation.latitude, currentLocation.longitude])
    } else {
      const userIcon = L.divIcon({
        html: `
          <div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" style="box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);"></div>
        `,
        iconSize: [24, 24],
        className: "",
      })

      userMarkerRef.current = L.marker([currentLocation.latitude, currentLocation.longitude], {
        icon: userIcon,
      }).addTo(map.current)

      userMarkerRef.current.bindPopup(
        `<div class="text-sm"><strong>Your Location</strong><br/>${currentLocation.latitude.toFixed(4)}, ${currentLocation.longitude.toFixed(4)}</div>`,
      )
    }
  }, [currentLocation, showUserLocation])

  // Add tower marker to map
  const addTowerMarker = (tower: CellTower, L: any) => {
    if (!map.current || markersRef.current.has(tower.id)) return

    const signalQuality =
      tower.signal_strength >= 80
        ? { color: "#16a34a", label: "Excellent" }
        : tower.signal_strength >= 60
          ? { color: "#eab308", label: "Good" }
          : tower.signal_strength >= 40
            ? { color: "#f97316", label: "Fair" }
            : { color: "#ef4444", label: "Poor" }

    const towerIcon = L.divIcon({
      html: `
        <div class="w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center" style="background-color: ${signalQuality.color};">
          <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 13H4a1 1 0 00-1 1v2a1 1 0 001 1h11a1 1 0 001-1v-2a1 1 0 00-1-1z" />
          </svg>
        </div>
      `,
      iconSize: [28, 28],
      className: "",
    })

    const marker = L.marker([tower.latitude, tower.longitude], { icon: towerIcon })
      .bindPopup(`
        <div class="text-sm space-y-1">
          <div><strong>${tower.name}</strong></div>
          <div>Provider: ${tower.provider}</div>
          <div>Technology: ${tower.technology}</div>
          <div>Signal: ${signalQuality.label} (${tower.signal_strength}%)</div>
          <div>Bandwidth: ${tower.bandwidth} Mbps</div>
          <div>Coverage: ${tower.coverage_radius}km</div>
        </div>
      `)
      .addTo(map.current)

    markersRef.current.set(tower.id, marker)

    // Add coverage circle
    if (showHeatmap) {
      L.circle([tower.latitude, tower.longitude], {
        radius: tower.coverage_radius * 1000, // Convert km to meters
        color: signalQuality.color,
        fillColor: signalQuality.color,
        fillOpacity: 0.1,
        weight: 2,
        dashArray: "5, 5",
      }).addTo(map.current)
    }
  }

  // Update markers when towers change
  useEffect(() => {
    if (!map.current || !mounted) return

    const L = window.L
    if (!L) return

    // Clear existing tower markers but keep user marker
    markersRef.current.forEach((marker) => {
      map.current.removeLayer(marker)
    })
    markersRef.current.clear()

    // Re-add towers
    towers.forEach((tower) => {
      addTowerMarker(tower, L)
    })
  }, [towers, mounted, showHeatmap])

  if (!mounted) {
    return <div className={`${height} bg-muted rounded-lg animate-pulse`} />
  }

  return (
    <div className="w-full space-y-4">
      {error && (
        <Card className="p-4 border-destructive bg-destructive/10">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        </Card>
      )}

      <div
        ref={mapContainer}
        className={`${height} rounded-lg overflow-hidden border border-border shadow-md relative`}
        style={{ minHeight: "400px" }}
      />

      {/* Location Info Card */}
      {currentLocation && (
        <Card className="p-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>
                {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)}
              </span>
            </div>
            {towers.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Signal className="w-4 h-4" />
                <span>{towers.length} towers</span>
              </div>
            )}
            {connectivityData.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wifi className="w-4 h-4" />
                <span>{connectivityData.length} coverage zones</span>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
