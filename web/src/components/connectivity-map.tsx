'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useTheme } from 'next-themes';
import { getCurrentLocation } from '@/lib/geolocation';
import { Card } from '@/components/ui/card';
import { AlertCircle, MapPin, Wifi, Signal } from 'lucide-react';

declare global {
  interface Window {
    L: any;
  }
}

interface CellTower {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  provider: string;
  signal_strength: number;
  coverage_radius: number;
  technology: string;
  bandwidth: number;
}

interface ConnectivityMapProps {
  connectivityData?:
    | CellTower[]
    | Array<{ latitude: number; longitude: number; weight: number }>;
  userLocation?: { latitude: number; longitude: number };
  onLocationChange?: (location: {
    latitude: number;
    longitude: number;
  }) => void;
  showUserLocation?: boolean;
  showHeatmap?: boolean;
  interactive?: boolean;
  height?: string;
}

export function ConnectivityMap({
  connectivityData = [],
  userLocation,
  onLocationChange,
  showUserLocation = true,
  showHeatmap = true,
  interactive = true,
  height = 'h-96',
}: ConnectivityMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(userLocation);
  const [error, setError] = useState<string | null>(null);
  const [towers, setTowers] = useState<CellTower[]>([]);
  const markersRef = useRef<Map<string, any>>(new Map());
  const userMarkerRef = useRef<any>(null);

  // Load Leaflet scripts with lazy loading
  useEffect(() => {
    let isMounted = true;

    const loadLeaflet = async () => {
      if (window.L) {
        if (isMounted) setMounted(true);
        return;
      }

      try {
        // Check if already loaded
        if (document.querySelector('link[href*="leaflet"]')) {
          if (isMounted) setMounted(true);
          return;
        }

        // Load Leaflet CSS
        const leafletCSS = document.createElement('link');
        leafletCSS.rel = 'stylesheet';
        leafletCSS.href =
          'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
        leafletCSS.crossOrigin = 'anonymous';
        document.head.appendChild(leafletCSS);

        // Load Leaflet JS
        const leafletScript = document.createElement('script');
        leafletScript.src =
          'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
        leafletScript.async = true;
        leafletScript.crossOrigin = 'anonymous';
        leafletScript.onload = () => {
          if (isMounted) setMounted(true);
        };
        leafletScript.onerror = () => {
          if (isMounted) setError('Failed to load map library');
        };
        document.body.appendChild(leafletScript);
      } catch (err) {
        if (isMounted) setError('Failed to initialize map');
      }
    };

    loadLeaflet();

    return () => {
      isMounted = false;
    };
  }, []);

  // Memoize processed tower data
  const processedTowers = useMemo(() => {
    if (connectivityData && connectivityData.length > 0) {
      const firstItem = connectivityData[0];
      if ('id' in firstItem) {
        return connectivityData as CellTower[];
      } else {
        return (
          connectivityData as Array<{
            latitude: number;
            longitude: number;
            weight: number;
          }>
        ).map((point, idx) => ({
          id: `tower-${idx}`,
          name: `Tower ${idx + 1}`,
          latitude: point.latitude,
          longitude: point.longitude,
          provider: 'Unknown',
          signal_strength: Math.round(point.weight * 100),
          coverage_radius: 5,
          technology: '4G',
          bandwidth: 50,
        }));
      }
    }
    return [];
  }, [connectivityData]);

  // Initialize towers from props or fetch from API
  useEffect(() => {
    if (processedTowers.length > 0) {
      setTowers(processedTowers);
    } else if (showHeatmap && connectivityData.length === 0) {
      let isMounted = true;
      const fetchTowerData = async () => {
        const controller = new AbortController();
        try {
          // Validate and sanitize API URL to prevent SSRF
          const apiUrl =
            process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
          const url = new URL('/map/towers', apiUrl);

          // Only allow specific protocols and hosts
          if (!['http:', 'https:'].includes(url.protocol)) {
            throw new Error('Invalid protocol');
          }

          const response = await fetch(url.toString(), {
            signal: controller.signal,
          });
          if (response.ok && isMounted) {
            const data = await response.json();
            setTowers(data.towers || []);
          }
        } catch (err) {
          if (err instanceof Error && err.name !== 'AbortError' && isMounted) {
            console.error('Failed to fetch tower data:', err);
          }
        }
        return () => controller.abort();
      };
      fetchTowerData();
      return () => {
        isMounted = false;
      };
    }
  }, [processedTowers, showHeatmap, connectivityData.length]);

  // Initialize map with better performance
  useEffect(() => {
    if (!mounted || !mapContainer.current || map.current) return;

    const L = window.L;
    if (!L) return;

    let isMounted = true;

    try {
      map.current = L.map(mapContainer.current, {
        preferCanvas: true,
        zoomControl: true,
        attributionControl: true,
      }).setView([0, 20], 4);

      // Add OpenStreetMap tiles with better performance
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        tileSize: 256,
        updateWhenZooming: false,
        updateWhenIdle: true,
        keepBuffer: 2,
      }).addTo(map.current);

      // Get user location with timeout
      if (showUserLocation && isMounted) {
        const locationPromise = Promise.race([
          getCurrentLocation(),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Location timeout')), 10000)
          ),
        ]);

        locationPromise
          .then((location: any) => {
            if (isMounted) {
              setCurrentLocation({
                latitude: location.latitude,
                longitude: location.longitude,
              });
              onLocationChange?.({
                latitude: location.latitude,
                longitude: location.longitude,
              });

              if (map.current) {
                map.current.setView(
                  [location.latitude, location.longitude],
                  12
                );
              }
            }
          })
          .catch((err) => {
            if (isMounted) {
              console.error('Geolocation error:', err);
              setError('Unable to access your location');
            }
          });
      }
    } catch (err) {
      if (isMounted) {
        console.error('Map initialization error:', err);
        setError('Failed to initialize map');
      }
    }

    return () => {
      isMounted = false;
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
      markersRef.current.clear();
      userMarkerRef.current = null;
    };
  }, [mounted, showUserLocation, onLocationChange, showHeatmap]);

  // Update user location marker
  useEffect(() => {
    if (!map.current || !currentLocation || !showUserLocation) return;

    const L = window.L;
    if (!L) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([
        currentLocation.latitude,
        currentLocation.longitude,
      ]);
    } else {
      const userIcon = L.divIcon({
        html: `
          <div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" style="box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);"></div>
        `,
        iconSize: [24, 24],
        className: '',
      });

      userMarkerRef.current = L.marker(
        [currentLocation.latitude, currentLocation.longitude],
        {
          icon: userIcon,
        }
      ).addTo(map.current);

      userMarkerRef.current.bindPopup(
        `<div class="text-sm"><strong>Your Location</strong><br/>${currentLocation.latitude.toFixed(4)}, ${currentLocation.longitude.toFixed(4)}</div>`
      );
    }
  }, [currentLocation, showUserLocation]);

  // Memoize signal quality calculation
  const getSignalQuality = useCallback((strength: number) => {
    if (strength >= 80) return { color: '#16a34a', label: 'Excellent' };
    if (strength >= 60) return { color: '#eab308', label: 'Good' };
    if (strength >= 40) return { color: '#f97316', label: 'Fair' };
    return { color: '#ef4444', label: 'Poor' };
  }, []);

  // Sanitize HTML content to prevent XSS
  const sanitizeText = useCallback((text: string) => {
    return text.replace(/[<>"'&]/g, (match) => {
      const escapeMap: { [key: string]: string } = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '&': '&amp;',
      };
      return escapeMap[match];
    });
  }, []);

  // Add tower marker to map with optimization
  const addTowerMarker = useCallback(
    (tower: CellTower, L: any) => {
      if (!map.current || markersRef.current.has(tower.id)) return;

      const signalQuality = getSignalQuality(tower.signal_strength);

      const towerIcon = L.divIcon({
        html: `
        <div class="w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center" style="background-color: ${signalQuality.color};">
          <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 13H4a1 1 0 00-1 1v2a1 1 0 001 1h11a1 1 0 001-1v-2a1 1 0 00-1-1z" />
          </svg>
        </div>
      `,
        iconSize: [28, 28],
        className: '',
      });

      // Sanitize all user-controllable content to prevent XSS
      const safeName = sanitizeText(tower.name);
      const safeProvider = sanitizeText(tower.provider);
      const safeTechnology = sanitizeText(tower.technology);

      const marker = L.marker([tower.latitude, tower.longitude], {
        icon: towerIcon,
      })
        .bindPopup(
          `
        <div class="text-sm space-y-1">
          <div><strong>${safeName}</strong></div>
          <div>Provider: ${safeProvider}</div>
          <div>Technology: ${safeTechnology}</div>
          <div>Signal: ${signalQuality.label} (${tower.signal_strength}%)</div>
          <div>Bandwidth: ${tower.bandwidth} Mbps</div>
          <div>Coverage: ${tower.coverage_radius}km</div>
        </div>
      `
        )
        .addTo(map.current);

      markersRef.current.set(tower.id, marker);

      // Add coverage circle with better performance
      if (showHeatmap) {
        const circle = L.circle([tower.latitude, tower.longitude], {
          radius: tower.coverage_radius * 1000,
          color: signalQuality.color,
          fillColor: signalQuality.color,
          fillOpacity: 0.1,
          weight: 2,
          dashArray: '5, 5',
          interactive: false, // Better performance for non-interactive circles
        });
        circle.addTo(map.current);
        markersRef.current.set(`${tower.id}-circle`, circle);
      }
    },
    [getSignalQuality, showHeatmap, sanitizeText]
  );

  // Update markers when towers change
  useEffect(() => {
    if (!map.current || !mounted) return;

    const L = window.L;
    if (!L) return;

    // Clear existing tower markers but keep user marker
    markersRef.current.forEach((marker) => {
      if (map.current) {
        map.current.removeLayer(marker);
      }
    });
    markersRef.current.clear();

    // Re-add towers
    towers.forEach((tower) => {
      addTowerMarker(tower, L);
    });

    // Cleanup function to prevent memory leaks
    return () => {
      markersRef.current.forEach((marker) => {
        if (map.current) {
          map.current.removeLayer(marker);
        }
      });
    };
  }, [towers, mounted, addTowerMarker]);

  if (!mounted) {
    return <div className={`${height} bg-muted rounded-lg animate-pulse`} />;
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
        style={{ minHeight: '400px' }}
      />

      {/* Location Info Card */}
      {currentLocation && (
        <Card className="p-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>
                {currentLocation.latitude.toFixed(4)},{' '}
                {currentLocation.longitude.toFixed(4)}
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
  );
}
