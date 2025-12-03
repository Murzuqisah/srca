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
              <span className="text-foreground">Plans to Stay Secure</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your security needs. All plans include our core protection features.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Zero Standard',
                price: '$2.99',
                period: '/month',
                features: [
                  'Secure up to 5 devices',
                  'Basic malware protection',
                  'Email support',
                  'Standard VPN access'
                ]
              },
              {
                name: 'Zero Plus',
                price: '$20.99',
                period: '/month',
                popular: true,
                features: [
                  'Unlimited device protection',
                  'Advanced threat detection',
                  'Priority support',
                  'Premium VPN servers',
                  'Identity monitoring'
                ]
              },
              {
                name: 'Zero Ultimate',
                price: '$35.99',
                period: '/month',
                features: [
                  'Everything in Plus',
                  'Business-grade security',
                  'Dedicated account manager',
                  'Custom security policies',
                  'Advanced reporting'
                ]
              }
            ].map((plan, idx) => (
              <Card key={idx} className={`relative p-8 glass-card ${plan.popular ? 'border-primary-500' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold btn-curvy">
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
                      <CheckCircle className="w-5 h-5 text-blue-400" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full btn-curvy ${plan.popular 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0' 
                    : 'glass-card hover:bg-gray-700 text-white'
                  }`}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
