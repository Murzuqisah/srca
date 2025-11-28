'use client';

import { Navigation } from '@/components/sections/navigation';
import { Hero } from '@/components/sections/hero';
import { Features } from '@/components/sections/features';
import { Coverage } from '@/components/sections/coverage';
import { Pricing } from '@/components/sections/pricing';
import { Footer } from '@/components/sections/footer';
import { InstallPrompt } from '@/components/install-prompt';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-earth-darkGreen via-earth-olive to-earth-brown text-foreground overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-earth-olive/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-earth-gold/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-earth-brown/25 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-earth-cream/20 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>

      <Navigation />
      <Hero />
      <Features />
      <Coverage />
      <Pricing />
      <Footer />
      <InstallPrompt />
    </div>
  );
}
