'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Shield, Zap, Wifi } from 'lucide-react';

export function Hero() {
  return (
    <>
      {/* EYEBROW: Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 pt-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Blazing-Fast.
                </span>
                <br />
                <span className="text-foreground">
                  Unbreakable Security
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Protect your digital life with our advanced AI-powered security platform. 
                Real-time threat detection for rural connectivity across Africa.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 text-lg font-semibold border-0 btn-curvy">
                  Get Started
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg btn-curvy glass-card">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-in-up delay-500">
            <div className="relative">
              {/* Main illustration placeholder */}
              <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <Globe className="w-24 h-24 text-blue-400 mx-auto mb-4 animate-spin-slow" />
                  <p className="text-muted-foreground">Interactive Security Dashboard</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center animate-float">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center animate-float delay-1000">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center animate-float delay-2000">
                <Wifi className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
