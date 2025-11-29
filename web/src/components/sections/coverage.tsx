'use client';

import { MapPin, Users, Signal, Zap } from 'lucide-react';

const stats = [
  {
    icon: MapPin,
    label: 'Locations',
    value: '5+',
    description: 'Kenyan communities',
  },
  {
    icon: Users,
    label: 'Reports',
    value: '500+',
    description: 'Community reports',
  },
  {
    icon: Signal,
    label: 'Coverage',
    value: '85%',
    description: 'Network availability',
  },
  {
    icon: Zap,
    label: 'Response',
    value: '<2min',
    description: 'USSD response time',
  },
];

export function Coverage() {
  return (
    <section
      id="coverage"
      className="py-12 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8 bg-earth-darkGreen/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{color: '#fefae0'}}>
            Real Impact Across Africa
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
            Supporting rural communities with reliable connectivity insights
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-earth-gold/20 rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-earth-gold" />
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-earth-cream mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-earth-gold mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-earth-cream/60">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 lg:mt-16 text-center">
          <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-earth-cream mb-3 sm:mb-4">
              Emergency Access: *123*1#
            </h3>
            <p className="text-sm sm:text-base text-earth-cream/80 mb-4 sm:mb-6">
              Works on any phone, even basic feature phones. No internet
              required.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
              <div className="bg-earth-cream/5 p-3 sm:p-4 rounded-lg">
                <div className="text-sm font-medium text-earth-gold mb-1">
                  Report Issues
                </div>
                <div className="text-xs sm:text-sm text-earth-cream/70">
                  Signal, speed, outages
                </div>
              </div>
              <div className="bg-earth-cream/5 p-3 sm:p-4 rounded-lg">
                <div className="text-sm font-medium text-earth-gold mb-1">
                  Get Help
                </div>
                <div className="text-xs sm:text-sm text-earth-cream/70">
                  Tips, status, emergency
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
