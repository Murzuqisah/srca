'use client';

import { useEffect, useState } from 'react';
import { MapPin, Signal, Wifi } from 'lucide-react';

interface LocationData {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  quality: number;
  provider: string;
  reports: number;
}

const sampleLocations: LocationData[] = [
  { id: '1', name: 'Kibera', latitude: -1.3133, longitude: 36.7833, quality: 6.5, provider: 'Safaricom', reports: 23 },
  { id: '2', name: 'Mathare', latitude: -1.2581, longitude: 36.8567, quality: 7.2, provider: 'Airtel', reports: 15 },
  { id: '3', name: 'Mukuru', latitude: -1.3167, longitude: 36.8833, quality: 5.8, provider: 'Telkom', reports: 31 },
  { id: '4', name: 'Kawangware', latitude: -1.2833, longitude: 36.7333, quality: 8.1, provider: 'Safaricom', reports: 8 },
  { id: '5', name: 'Dandora', latitude: -1.2500, longitude: 36.8833, quality: 6.9, provider: 'Airtel', reports: 19 },
];

export function ConnectivityMap() {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [locations, setLocations] = useState<LocationData[]>(sampleLocations);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationClick = (location: LocationData) => {
    try {
      setSelectedLocation(location);
    } catch (err) {
      setError('Failed to load location details');
    }
  };

  const getQualityColor = (quality: number) => {
    if (quality >= 8) return '#606c38'; // Good - olive
    if (quality >= 6) return '#dda15e'; // Fair - gold
    return '#bc6c25'; // Poor - brown
  };

  const getQualityLabel = (quality: number) => {
    if (quality >= 8) return 'Excellent';
    if (quality >= 6) return 'Good';
    if (quality >= 4) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="w-full h-96 relative rounded-xl overflow-hidden" style={{background: 'rgba(254, 250, 224, 0.1)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
      {/* Map Header */}
      <div className="absolute top-4 left-4 z-10 p-3 rounded-lg" style={{background: 'rgba(40, 54, 24, 0.9)', backdropFilter: 'blur(10px)'}}>
        <h3 className="text-sm font-semibold flex items-center" style={{color: '#fefae0'}}>
          <MapPin className="w-4 h-4 mr-2" />
          Rural Kenya Coverage Map
        </h3>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-10 p-3 rounded-lg space-y-2" style={{background: 'rgba(40, 54, 24, 0.9)', backdropFilter: 'blur(10px)'}}>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{background: '#606c38'}}></div>
          <span className="text-xs" style={{color: '#fefae0'}}>Excellent (8+)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{background: '#dda15e'}}></div>
          <span className="text-xs" style={{color: '#fefae0'}}>Good (6-8)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{background: '#bc6c25'}}></div>
          <span className="text-xs" style={{color: '#fefae0'}}>Fair (4-6)</span>
        </div>
      </div>

      {/* Simplified Map Background */}
      <div className="w-full h-full relative" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 100%)'}}>
        {/* Location Markers */}
        {sampleLocations.map((location) => (
          <div
            key={location.id}
            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
            style={{
              left: `${((location.longitude + 37) / 2) * 100}%`,
              top: `${((location.latitude + 2) / 2) * 100}%`,
            }}
            onClick={() => handleLocationClick(location)}
          >
            <div
              className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow-lg"
              style={{background: getQualityColor(location.quality)}}
            >
              <Signal className="w-3 h-3 text-white" />
            </div>
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <div className="px-2 py-1 rounded text-xs font-medium" style={{background: 'rgba(40, 54, 24, 0.9)', color: '#fefae0'}}>
                {location.name}
              </div>
            </div>
          </div>
        ))}

        {/* Location Details Panel */}
        {selectedLocation && (
          <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg" style={{background: 'rgba(40, 54, 24, 0.95)', backdropFilter: 'blur(20px)'}}>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-lg" style={{color: '#fefae0'}}>{selectedLocation.name}</h4>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Signal className="w-4 h-4" style={{color: '#dda15e'}} />
                    <span className="text-sm" style={{color: '#fefae0'}}>
                      {selectedLocation.quality}/10 ({getQualityLabel(selectedLocation.quality)})
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Wifi className="w-4 h-4" style={{color: '#dda15e'}} />
                    <span className="text-sm" style={{color: '#fefae0'}}>{selectedLocation.provider}</span>
                  </div>
                  <div className="text-sm" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
                    {selectedLocation.reports} reports
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedLocation(null)}
                className="text-sm px-3 py-1 rounded hover:bg-opacity-80"
                style={{background: '#bc6c25', color: '#fefae0'}}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}