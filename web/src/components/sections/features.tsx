'use client';

import { Smartphone, Brain, MapPin, Bell } from 'lucide-react';

const features = [
  {
    icon: Smartphone,
    title: 'USSD Reporting',
    description:
      'Dial *123*1# on any phone to report connectivity issues instantly.',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description:
      'Vertex AI provides smart recommendations and network optimization.',
  },
  {
    icon: MapPin,
    title: 'Coverage Maps',
    description:
      'Real-time connectivity quality maps for rural African communities.',
  },
  {
    icon: Bell,
    title: 'SMS Alerts',
    description: 'Get instant SMS notifications about network status and tips.',
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="py-12 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{color: '#fefae0'}}>
            Connectivity for Everyone
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
            Designed for rural Africa with offline-first approach and universal access
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center hover:bg-earth-cream/5 transition-colors"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-earth-gold/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-earth-gold" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-earth-cream mb-2 sm:mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-earth-cream/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
