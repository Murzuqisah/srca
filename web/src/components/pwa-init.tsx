'use client';

import { useEffect } from 'react';
import { usePWA } from '@/hooks/use-pwa';

export function PWAInit() {
  const { requestNotifications } = usePWA();

  useEffect(() => {
    // Request notification permission on first visit
    const hasRequestedNotifications = localStorage.getItem(
      'srca-notifications-requested'
    );
    if (!hasRequestedNotifications) {
      setTimeout(() => {
        requestNotifications().then(() => {
          localStorage.setItem('srca-notifications-requested', 'true');
        });
      }, 3000); // Wait 3 seconds after page load
    }
  }, [requestNotifications]);

  return null;
}
