'use client';

import { Button } from '@/components/ui/button';
import { BarChart3, MapPin, Radar, Sparkles } from 'lucide-react';

export function Features() {
  return (
    <>
      {/* EYEBROW: Features Section */}
      <section id="features" className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">One platform.</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                Every signal, mapped.
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A field-ready intelligence suite for governments, NGOs, schools, and communities working to close the
              connectivity gap.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Radar,
                title: 'Signal Census',
                description: 'Automated surveys blend device telemetry with community feedback to build an always-on map.'
              },
              {
                icon: MapPin,
                title: 'Infrastructure Insights',
                description: 'Validate tower performance, power resilience, and last-mile reach with actionable reports.'
              },
              {
                icon: BarChart3,
                title: 'Outcome Analytics',
                description: 'Track education, health, and economic impacts tied directly to connectivity improvements.'
              }
            ].map((item, idx) => (
              <div key={idx} className="dashboard-card rounded-3xl p-6 border border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-200 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-cyan-200 text-sm font-semibold uppercase tracking-[0.2em]">
                <Sparkles className="w-4 h-4" />
                Field-ready workflows
              </div>
              <h3 className="text-3xl font-semibold text-foreground">
                From survey to strategy in one connected flow.
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Align engineers, administrators, and community leaders with shared dashboards, verified updates,
                and real-time progress markers.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Offline-ready capture', 'AI-assisted validation', 'Custom dashboards', 'Secure role access'].map(
                  (item) => (
                    <span key={item} className="dashboard-chip text-slate-100">
                      {item}
                    </span>
                  )
                )}
              </div>
              <Button className="bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 mt-6 border-0 btn-curvy shadow-lg shadow-cyan-500/20">
                Explore the platform
              </Button>
            </div>
            <div className="relative">
              <div className="w-full h-80 dashboard-card rounded-3xl border border-white/10 p-6">
                <div className="h-full rounded-2xl bg-gradient-to-br from-slate-900/80 via-slate-900 to-cyan-900/30 border border-white/5 p-6 flex flex-col justify-between">
                  <div className="text-sm text-cyan-100">Live Coverage Pulse</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="dashboard-kpi p-4">
                      <p className="text-xs text-slate-400 uppercase tracking-widest">Active Surveys</p>
                      <p className="text-2xl font-semibold text-slate-100 mt-2">128</p>
                    </div>
                    <div className="dashboard-kpi p-4">
                      <p className="text-xs text-slate-400 uppercase tracking-widest">Verified Towers</p>
                      <p className="text-2xl font-semibold text-slate-100 mt-2">342</p>
                    </div>
                    <div className="dashboard-kpi p-4">
                      <p className="text-xs text-slate-400 uppercase tracking-widest">Schools Online</p>
                      <p className="text-2xl font-semibold text-slate-100 mt-2">58%</p>
                    </div>
                    <div className="dashboard-kpi p-4">
                      <p className="text-xs text-slate-400 uppercase tracking-widest">Action Items</p>
                      <p className="text-2xl font-semibold text-slate-100 mt-2">26</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
