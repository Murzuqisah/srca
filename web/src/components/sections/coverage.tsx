'use client';

import { Shield, Zap, Globe } from 'lucide-react';
import dynamic from 'next/dynamic';

const LiveMap = dynamic(() => import('@/components/live-map'), { ssr: false });

export function Coverage() {
  return (
    <>
      {/* EYEBROW: Coverage Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Stay Safe Wherever You Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our global network protects you across all devices and locations with real-time security monitoring.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Shield,
                title: 'Advanced Protection',
                description: 'Multi-layered security that adapts to emerging threats in real-time.'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Zero-lag protection that works seamlessly in the background.'
              },
              {
                icon: Globe,
                title: 'Global Coverage',
                description: 'Worldwide threat intelligence network keeps you protected anywhere.'
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-10 h-10 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Map Visualization */}
          <div className="relative">
            <div className="glass-card rounded-3xl p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Global Server Coverage
                </h3>
                <p className="text-muted-foreground">
                  Connect securely to our servers in key regions and experience blazing-fast protection.
                </p>
              </div>
              
              {/* Live Interactive Map */}
              <div className="relative h-64 md:h-80 glass-card rounded-2xl overflow-hidden">
                <LiveMap />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
