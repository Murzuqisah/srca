'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Signal, TrendingUp, Shield, Users, MapPin, Bell, Smartphone, Brain, Globe, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: MapPin,
      title: 'Community Mapping',
      description: 'USSD/SMS-powered connectivity reporting accessible to everyone, even without internet.',
    },
    {
      icon: TrendingUp,
      title: 'AI Analytics',
      description: 'Vertex AI predictions for coverage quality, congestion, and infrastructure recommendations.',
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Real-time SMS notifications about outages, congestion, and optimal connectivity times.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with JWT authentication and encrypted data transmission.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Empower local communities to report issues and contribute to infrastructure planning.',
    },
    {
      icon: Signal,
      title: 'Multi-Provider Support',
      description: 'Track and compare connectivity across different network providers and technologies.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-accent to-secondary">
      {/* Navigation */}
      <nav className="glass-navbar fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Globe className="w-8 h-8 text-muted" />
              <span className="text-xl font-bold text-primary-foreground font-serif">SRCA</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#features" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth">
                Features
              </Link>
              <Link href="#coverage" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth">
                Coverage
              </Link>
              <Link href="/dashboard" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth">
                Dashboard
              </Link>
              <Button variant="outline" size="sm" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Login
              </Button>
              <Button size="sm" className="bg-muted text-primary hover:bg-muted/90">
                Sign Up
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-primary-foreground hover:text-muted transition-smooth"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-primary-foreground/10 glass backdrop-blur-lg">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link href="#features" className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth">
                  Features
                </Link>
                <Link href="#coverage" className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth">
                  Coverage
                </Link>
                <Link href="/dashboard" className="block px-3 py-2 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-smooth">
                  Dashboard
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-muted/20">
              <Signal className="h-4 w-4 text-muted" />
              <span className="text-sm font-medium text-muted">AI-Powered Connectivity</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary-foreground font-serif">
              Empowering Rural Africa with{' '}
              <span className="text-muted">Smart Connectivity</span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Map, monitor, and improve network connectivity in low-infrastructure regions using AI-powered analytics and community-driven insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-muted text-primary hover:bg-muted/90 transition-smooth">
                View Dashboard
              </Button>
              <Button size="lg" variant="outline" className="glass border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-smooth">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-primary-foreground/20 glass-card">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: '5+', label: 'Locations Mapped' },
              { value: '50+', label: 'Reports Submitted' },
              { value: '85%', label: 'Coverage Rate' },
              { value: '24/7', label: 'Monitoring' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-2"
              >
                <div className="text-3xl md:text-4xl font-bold text-muted font-serif">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-serif">
              Comprehensive Connectivity Solutions
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Everything you need to understand, monitor, and improve network connectivity in your region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card variant="glass" className="h-full border-primary-foreground/10 glass-hover">
                  <CardContent className="pt-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-muted/20 flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-muted" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary-foreground font-serif">{feature.title}</h3>
                    <p className="text-primary-foreground/70">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Globe Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <div className="space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-serif">
              Real Impact Across Africa
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Connecting communities across Africa with AI-powered connectivity insights
            </p>
          </div>
          
          <div className="relative w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
            <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 border border-primary-foreground/20 flex items-center justify-center overflow-hidden glass">
              <Globe className="w-32 h-32 text-muted animate-spin-slow" />
              
              {/* Connection points */}
              <div className="absolute top-16 left-20 w-3 h-3 bg-muted rounded-full animate-pulse"></div>
              <div className="absolute top-32 right-16 w-3 h-3 bg-primary-foreground rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-20 left-32 w-3 h-3 bg-muted rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-16 right-24 w-3 h-3 bg-primary-foreground rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
            </div>
            
            {/* Floating location markers */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-muted/20 rounded-full flex items-center justify-center animate-float glass">
              <MapPin className="w-4 h-4 text-muted" />
            </div>
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center animate-float glass" style={{animationDelay: '1s'}}>
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center animate-float glass" style={{animationDelay: '2s'}}>
              <MapPin className="w-4 h-4 text-secondary" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card variant="glass" className="border-muted/20 bg-gradient-to-br from-muted/5 to-secondary/5">
            <CardContent className="py-16 px-8 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground font-serif">
                Ready to Improve Connectivity?
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                Join communities mapping and monitoring network connectivity across rural Africa.
              </p>
              <Button size="lg" className="bg-muted text-primary hover:bg-muted/90 transition-smooth">
                Get Started Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-primary-foreground/10 glass">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="w-8 h-8 text-muted" />
                <span className="text-xl font-bold text-primary-foreground font-serif">SRCA</span>
              </div>
              <p className="text-sm text-primary-foreground/70 mb-4 max-w-xs">
                AI-powered connectivity mapping for rural African communities.
              </p>
              <div className="text-xs text-primary-foreground/60">
                Emergency: *123*1#
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-primary-foreground mb-3">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="#features" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Features</Link></li>
                <li><Link href="#coverage" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Coverage</Link></li>
                <li><Link href="/dashboard" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-primary-foreground mb-3">Support</h3>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Help Center</Link></li>
                <li><Link href="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Contact Us</Link></li>
                <li><Link href="/privacy" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
              <div className="text-xs sm:text-sm text-primary-foreground/60 text-center sm:text-left">
                © 2024 SRCA. Built for African rural communities with ❤️
              </div>
              <div className="flex space-x-4 sm:space-x-6">
                <Link href="/terms" className="text-xs sm:text-sm text-primary-foreground/60 hover:text-primary-foreground">Terms</Link>
                <Link href="/privacy" className="text-xs sm:text-sm text-primary-foreground/60 hover:text-primary-foreground">Privacy</Link>
                <Link href="/cookies" className="text-xs sm:text-sm text-primary-foreground/60 hover:text-primary-foreground">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}