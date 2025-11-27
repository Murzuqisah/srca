export const SIGNAL_COLORS = {
  excellent: "#16a34a",
  good: "#eab308",
  fair: "#f97316",
  poor: "#ef4444",
}

export const MAP_CONFIG = {
  defaultCenter: [0, 20] as [number, number], // Africa center (Leaflet uses [lat, lng])
  defaultZoom: 4,
  minZoom: 2,
  maxZoom: 18,
}

export interface MapMarker {
  id: string
  latitude: number
  longitude: number
  type: "tower" | "location" | "alert" | "user"
  title: string
  signalStrength?: number
  data?: Record<string, any>
}

export interface HeatmapPoint {
  latitude: number
  longitude: number
  weight: number // 0-1, intensity value
}

// Leaflet handles heatmaps differently than Mapbox, so this function is not applicable
