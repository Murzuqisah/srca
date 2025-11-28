'use client';

import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-earth-brown text-earth-cream px-3 sm:px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
      <WifiOff className="w-4 h-4" />
      <span className="text-xs sm:text-sm font-medium">Offline</span>
    </div>
  );
}
