'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Shield, Zap, Wifi } from 'lucide-react';

export function Hero() {
  return (
    <>
      {/* EYEBROW: Hero Section */}
      <section className="relative px-3 sm:px-6 lg:px-8 py-12 pt-20 sm:py-16 sm:pt-24 lg:py-20 lg:pt-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="animate-fade-in-up">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 lg:mb-6">
                <span style={{background: 'linear-gradient(to right, #dda15e, #606c38)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                  Smart Rural
                </span>
                <br />
                <span style={{color: '#fefae0'}}>Connectivity Assist</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl mb-6 lg:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
                AI-powered connectivity mapping for rural African communities.
                Report via USSD (*123*1#), get SMS alerts, access real-time
                insights.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up delay-300 justify-center lg:justify-start">
              <Link href="/auth/signup" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold border-0 btn-curvy w-full sm:w-auto"
                  style={{background: 'linear-gradient(to right, #dda15e, #606c38)', color: '#fefae0'}}
                >
                  Get Started
                </Button>
              </Link>
              <Link href="#features" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg btn-curvy w-full sm:w-auto"
                  style={{border: '2px solid rgba(254, 250, 224, 0.3)', color: '#fefae0', background: 'rgba(254, 250, 224, 0.05)'}}
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-in-up delay-500 mt-8 lg:mt-0">
            <div className="relative">
              {/* Main illustration placeholder */}
              <div className="w-full h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-earth-olive/20 to-earth-brown/20 rounded-2xl lg:rounded-3xl border border-earth-cream/10 flex items-center justify-center">
                <div className="text-center px-4">
                  <Globe className="w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 text-earth-gold mx-auto mb-3 lg:mb-4 animate-spin-slow" />
                  <p className="text-earth-cream/70 text-sm sm:text-base">
                    Rural Connectivity Dashboard
                  </p>
                </div>
              </div>

              {/* Floating elements - responsive sizes */}
              <div className="absolute -top-2 sm:-top-4 -left-2 sm:-left-4 w-12 sm:w-16 h-12 sm:h-16 bg-earth-olive rounded-xl sm:rounded-2xl flex items-center justify-center animate-float">
                <Shield className="w-6 sm:w-8 h-6 sm:h-8 text-earth-cream" />
              </div>
              <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-12 sm:w-16 h-12 sm:h-16 bg-earth-gold rounded-xl sm:rounded-2xl flex items-center justify-center animate-float delay-1000">
                <Zap className="w-6 sm:w-8 h-6 sm:h-8 text-earth-darkGreen" />
              </div>
              <div className="absolute -bottom-2 sm:-bottom-4 -right-2 sm:-right-4 w-12 sm:w-16 h-12 sm:h-16 bg-earth-brown rounded-xl sm:rounded-2xl flex items-center justify-center animate-float delay-2000">
                <Wifi className="w-6 sm:w-8 h-6 sm:h-8 text-earth-cream" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
