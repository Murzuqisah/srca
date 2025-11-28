'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const LiveMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      center: [-1.2921, 36.8219], // Nairobi, Kenya
      zoom: 6,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
    });

    // Dark tile layer
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      {
        attribution: '',
        subdomains: 'abcd',
        maxZoom: 19,
      }
    ).addTo(map);

    // Network coverage points
    const coveragePoints = [
      { lat: -1.2921, lng: 36.8219, strength: 'high', name: 'Nairobi' },
      { lat: -4.0435, lng: 39.6682, strength: 'medium', name: 'Mombasa' },
      { lat: 0.3476, lng: 32.5825, strength: 'high', name: 'Kampala' },
      { lat: -6.7924, lng: 39.2083, strength: 'low', name: 'Dodoma' },
      { lat: -15.3875, lng: 28.3228, strength: 'medium', name: 'Lusaka' },
      { lat: -17.8252, lng: 31.0335, strength: 'high', name: 'Harare' },
      { lat: -26.2041, lng: 28.0473, strength: 'high', name: 'Johannesburg' },
      { lat: 9.0579, lng: 7.4951, strength: 'medium', name: 'Abuja' },
      { lat: 5.6037, lng: -0.187, strength: 'low', name: 'Accra' },
      { lat: 15.5007, lng: 32.5599, strength: 'medium', name: 'Khartoum' },
    ];

    // Add coverage circles with pulsing animation
    coveragePoints.forEach((point, index) => {
      const color =
        point.strength === 'high'
          ? '#606c38'
          : point.strength === 'medium'
            ? '#dda15e'
            : '#bc6c25';

      // Main coverage circle
      const circle = L.circle([point.lat, point.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.2,
        radius: 100000,
        weight: 2,
      }).addTo(map);

      // Pulsing marker
      const pulsingIcon = L.divIcon({
        className: 'pulsing-marker',
        html: `
          <div class="pulse-container" style="animation-delay: ${index * 200}ms">
            <div class="pulse-dot" style="background: ${color}"></div>
            <div class="pulse-ring" style="border-color: ${color}"></div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([point.lat, point.lng], { icon: pulsingIcon }).addTo(map);
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        .pulse-container {
          position: relative;
          width: 20px;
          height: 20px;
        }

        .pulse-dot {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          top: 6px;
          left: 6px;
          z-index: 2;
        }

        .pulse-ring {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid;
          border-radius: 50%;
          animation: pulse 2s infinite;
          opacity: 0.6;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
      <div
        ref={mapRef}
        className="w-full h-full rounded-2xl overflow-hidden"
        style={{ minHeight: '320px' }}
      />
    </>
  );
};

export default LiveMap;
