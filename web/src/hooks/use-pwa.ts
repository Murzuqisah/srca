'use client';

import { useEffect, useState } from 'react';
import { PWAManager } from '@/lib/pwa';

export function usePWA() {
  const [isOnline, setIsOnline] = useState(true);
  const [canInstall, setCanInstall] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const pwa = PWAManager.getInstance();
    pwa.init();

    // Online/offline status
    setIsOnline(navigator.onLine);
    pwa.onOnlineStatusChange(setIsOnline);

    // Install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const installApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setCanInstall(false);
        setDeferredPrompt(null);
      }
    }
  };

  const requestNotifications = async () => {
    const pwa = PWAManager.getInstance();
    return await pwa.requestNotificationPermission();
  };

  const showNotification = (title: string, options?: NotificationOptions) => {
    const pwa = PWAManager.getInstance();
    pwa.showNotification(title, options);
  };

  return {
    isOnline,
    canInstall,
    installApp,
    requestNotifications,
    showNotification,
  };
}
