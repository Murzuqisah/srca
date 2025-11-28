'use client';

import { usePWA } from '@/hooks/use-pwa';
import { Button } from '@/components/ui/button';
import { Download, X } from 'lucide-react';
import { useState } from 'react';

export function InstallPrompt() {
  const { canInstall, installApp } = usePWA();
  const [dismissed, setDismissed] = useState(false);

  if (!canInstall || dismissed) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 md:left-auto md:right-4 md:w-80 bg-earth-olive text-earth-cream p-3 sm:p-4 rounded-lg shadow-lg z-50">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-sm sm:text-base">Install SRCA</h3>
        <button 
          onClick={() => setDismissed(true)}
          className="text-earth-cream/70 hover:text-earth-cream p-1 -m-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs sm:text-sm mb-3 text-earth-cream/90 leading-relaxed">
        Install for offline access and faster reporting.
      </p>
      <Button 
        onClick={installApp}
        size="sm"
        className="bg-earth-gold text-earth-darkGreen hover:bg-earth-cream w-full text-sm font-medium"
      >
        <Download className="w-4 h-4 mr-2" />
        Install App
      </Button>
    </div>
  );
}