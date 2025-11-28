'use client';

import { lazy, Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

// Lazy load the map component
const ConnectivityMap = lazy(() =>
  import('./connectivity-map').then((module) => ({
    default: module.ConnectivityMap,
  }))
);

interface LazyMapProps {
  connectivityData?: any[];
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

function MapSkeleton({ height = 'h-96' }: { height?: string }) {
  return (
    <div className="w-full space-y-4">
      <Skeleton className={`${height} rounded-lg`} />
      <div className="p-4 border rounded-lg">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Skeleton className="w-4 h-4" />
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="w-4 h-4" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LazyMap(props: LazyMapProps) {
  return (
    <Suspense fallback={<MapSkeleton height={props.height} />}>
      <ConnectivityMap {...props} />
    </Suspense>
  );
}
