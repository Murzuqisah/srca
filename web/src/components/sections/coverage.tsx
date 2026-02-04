'use client';

import { Activity, Globe, MapPin, Radio } from 'lucide-react';
import dynamic from 'next/dynamic';

const LiveMap = dynamic(() => import('@/components/live-map'), { ssr: false });

export function Coverage() {
  return (
    <>
      {/* EYEBROW: Coverage Section */}
      <section id="coverage" className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">See the network.</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                Strengthen the signal.
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Blend crowdsourced data, satellite overlays, and infrastructure audits to pinpoint where investments
              matter most.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Radio,
                title: 'Coverage Health',
                description: 'Track 2G/3G/4G/5G reach with verified field measurements.'
              },
              {
                icon: Activity,
                title: 'Reliability Trends',
                description: 'Monitor uptime, jitter, and power resilience in rural deployments.'
              },
              {
                icon: Globe,
                title: 'Cross-Region Insights',
                description: 'Compare provinces, corridors, and districts to guide policy.'
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl dashboard-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-10 h-10 text-cyan-200" />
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
            <div className="dashboard-card rounded-3xl p-8 md:p-12 border border-white/10">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Live Coverage Intelligence
                </h3>
                <p className="text-muted-foreground">
                  Interactive mapping surfaces high-impact regions and urgent infrastructure gaps.
                </p>
              </div>
              
              {/* Live Interactive Map */}
              <div className="relative h-64 md:h-80 dashboard-card rounded-2xl overflow-hidden border border-white/5">
                <LiveMap />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-200">
                <span className="dashboard-chip">Verified sites</span>
                <span className="dashboard-chip">Community reports</span>
                <span className="dashboard-chip flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Priority corridors
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
