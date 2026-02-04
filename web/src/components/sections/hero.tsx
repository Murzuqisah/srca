'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Signal, ShieldCheck, Wifi } from 'lucide-react';

export function Hero() {
  return (
    <>
      {/* EYEBROW: Hero Section */}
      <section id="home" className="relative px-4 sm:px-6 lg:px-8 py-20 pt-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                <span className="bg-gradient-to-r from-cyan-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                  Connectivity you can see.
                </span>
                <br />
                <span className="text-foreground">Decisions you can trust.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                SRCA turns rural signal data into action. Map coverage, validate infrastructure,
                and deploy resources with confidence across Africa.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 px-8 py-4 text-lg font-semibold border-0 btn-curvy shadow-lg shadow-cyan-500/20">
                  Get Started
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg btn-curvy glass-card text-slate-100 border-white/10 hover:border-cyan-400/40">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-in-up delay-500">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-cyan-500/10 via-slate-900/40 to-emerald-400/10 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-6 rounded-2xl border border-white/5 backdrop-blur-sm bg-white/5"></div>
                <div className="relative z-10 text-center">
                  <Globe className="w-24 h-24 text-cyan-200 mx-auto mb-4 animate-spin-slow" />
                  <p className="text-slate-200">Live Connectivity Command Center</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <span className="dashboard-chip text-slate-100">Coverage: 83%</span>
                    <span className="dashboard-chip text-slate-100">Active Sites: 214</span>
                    <span className="dashboard-chip text-slate-100">Alerts: 6</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-cyan-500/30">
                <ShieldCheck className="w-8 h-8 text-slate-950" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-emerald-400 rounded-2xl flex items-center justify-center animate-float delay-1000 shadow-lg shadow-emerald-400/30">
                <Signal className="w-8 h-8 text-slate-950" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-amber-300 rounded-2xl flex items-center justify-center animate-float delay-2000 shadow-lg shadow-amber-300/30">
                <Wifi className="w-8 h-8 text-slate-950" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
