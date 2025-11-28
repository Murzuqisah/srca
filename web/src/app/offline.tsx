'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WifiOff, RotateCcw, Home } from 'lucide-react';

export default function OfflinePage() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    setIsOnline(navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-4 bg-destructive/10 rounded-full">
            <WifiOff className="w-8 h-8 text-destructive" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold mb-2">You're Offline</h1>
          <p className="text-muted-foreground">
            It looks like you've lost your internet connection. Some features
            may be limited.
          </p>
        </div>

        <div className="space-y-2 bg-muted p-4 rounded-lg">
          <p className="text-sm font-semibold">What you can still do:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>View cached pages and data</li>
            <li>Access previously loaded dashboards</li>
            <li>View your offline profile</li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <Button onClick={() => window.location.reload()} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Retry Connection
          </Button>
          <Link href="/" passHref>
            <Button variant="outline" className="w-full gap-2 bg-transparent">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
