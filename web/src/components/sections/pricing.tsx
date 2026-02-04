'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export function Pricing() {
  return (
    <>
      {/* EYEBROW: Pricing Section */}
      <section id="pricing" className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Programs for every mission</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Scale from pilot mapping to national connectivity strategy with role-based dashboards and reporting.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Pilot',
                price: 'Free',
                period: '',
                features: [
                  'Up to 3 districts',
                  'Community reporting',
                  'Basic analytics',
                  'Email support'
                ]
              },
              {
                name: 'Growth',
                price: 'Custom',
                period: '',
                popular: true,
                features: [
                  'Nationwide coverage',
                  'Advanced verification',
                  'Multi-team workspaces',
                  'Priority support',
                  'Impact reporting'
                ]
              },
              {
                name: 'Enterprise',
                price: 'Contact us',
                period: '',
                features: [
                  'Dedicated success team',
                  'Custom integrations',
                  'Data residency controls',
                  'SLA & governance',
                  'Advanced modeling'
                ]
              }
            ].map((plan, idx) => (
              <Card key={idx} className={`relative p-8 dashboard-card ${plan.popular ? 'border-cyan-400/60' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 px-4 py-2 rounded-full text-sm font-semibold btn-curvy shadow-lg shadow-cyan-500/20">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-200" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full btn-curvy ${plan.popular 
                    ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 border-0'
                    : 'glass-card hover:bg-white/10 text-white'
                  }`}
                >
                  {plan.popular ? 'Talk to sales' : 'Get started'}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
