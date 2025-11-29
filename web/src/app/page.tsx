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
    <div className="min-h-screen overflow-hidden" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)', color: '#fefae0'}}>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl animate-pulse" style={{backgroundColor: 'rgba(96, 108, 56, 0.3)'}}></div>
        <div className="absolute top-40 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{backgroundColor: 'rgba(221, 161, 94, 0.2)'}}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 rounded-full blur-3xl animate-pulse delay-2000" style={{backgroundColor: 'rgba(188, 108, 37, 0.25)'}}></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-3xl animate-pulse delay-3000" style={{backgroundColor: 'rgba(254, 250, 224, 0.2)'}}></div>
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
