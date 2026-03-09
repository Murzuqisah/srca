'use client';

import { Navigation } from '@/components/sections/navigation';
import { Hero } from '@/components/sections/hero';
import { Features } from '@/components/sections/features';
import { Coverage } from '@/components/sections/coverage';
import { Pricing } from '@/components/sections/pricing';
import { Footer } from '@/components/sections/footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Enhanced Animated Background - Environmental Monitoring Style */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Primary gradient orbs */}
        <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-[600px] h-[600px] bg-emerald-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-[450px] h-[450px] bg-blue-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid overlay for monitoring aesthetic */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Content with smooth transitions */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Features />
        <Coverage />
        <Pricing />
        <Footer />
      </div>
    </div>
  );
}
