'use client';

import { Navigation } from '@/components/sections/navigation';
import { Hero } from '@/components/sections/hero';
import { Features } from '@/components/sections/features';
import { Coverage } from '@/components/sections/coverage';
import { Pricing } from '@/components/sections/pricing';
import { Footer } from '@/components/sections/footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-900 text-foreground overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 left-16 w-72 h-72 bg-cyan-500/25 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-16 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-16 left-1/3 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-sky-400/20 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>

      <Navigation />
      <Hero />
      <Features />
      <Coverage />
      <Pricing />
      <Footer />
    </div>
  );
}
