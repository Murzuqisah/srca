'use client';

import Link from 'next/link';
import { Radio, Wifi, MapPin, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-8 h-8 text-cyan-400" />
              <span className="text-xl font-bold">SRCA</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/auth/login" className="px-4 py-2 text-slate-300 hover:text-white transition-colors">
                Login
              </Link>
              <Link href="/auth/signup" className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-cyan-400">AI-Powered Connectivity</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
            Smart Rural Connectivity Assist
          </h1>
          
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Real-time network analysis, USSD reporting, and AI-powered recommendations to improve connectivity across rural Africa
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard/modern" className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-lg font-semibold transition-all hover:scale-105">
              View Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/auth/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-lg font-semibold transition-all hover:scale-105">
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
          <p className="text-slate-400">Everything you need to monitor and improve rural connectivity</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-cyan-500/50 transition-all">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Interactive Maps</h3>
            <p className="text-slate-400 text-sm">Real-time coverage visualization with detailed network metrics</p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-emerald-500/50 transition-all">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
            <p className="text-slate-400 text-sm">Vertex AI-powered insights and recommendations</p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-purple-500/50 transition-all">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
              <Wifi className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">USSD Integration</h3>
            <p className="text-slate-400 text-sm">Works on any phone with *123*1# access</p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-amber-500/50 transition-all">
            <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
              <Radio className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">SMS Alerts</h3>
            <p className="text-slate-400 text-sm">Real-time notifications via Africa&apos;s Talking API</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl">
            <div className="text-4xl font-bold text-cyan-400 mb-2">72%</div>
            <div className="text-slate-400">Network Coverage</div>
          </div>
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl">
            <div className="text-4xl font-bold text-emerald-400 mb-2">1,247</div>
            <div className="text-slate-400">Active Users</div>
          </div>
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl">
            <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-slate-400">Monitoring</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center p-12 bg-gradient-to-r from-cyan-900/50 to-emerald-900/50 border border-cyan-500/20 rounded-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-slate-300 mb-8">Join thousands improving rural connectivity across Africa</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold transition-all hover:scale-105">
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard/modern" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg font-semibold transition-all hover:scale-105">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 bg-slate-900/50 mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Radio className="w-6 h-6 text-cyan-400" />
              <span className="font-semibold">SRCA</span>
            </div>
            <div className="text-slate-400 text-sm">
              © 2024 Smart Rural Connectivity Assist. Built for Africa with ❤️
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
