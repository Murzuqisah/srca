'use client';

import { Button } from '@/components/ui/button';
import { CheckCircle, Shield } from 'lucide-react';

export function Features() {
  return (
    <>
      {/* EYEBROW: Features Section */}
      <section id="features" className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">One App. Total</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Protection. Zero Fuss.
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive security solution that protects your digital life without compromising performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              {[
                { icon: CheckCircle, text: "Protect all your devices with one app" },
                { icon: CheckCircle, text: "Get instant alerts for security threats" },
                { icon: CheckCircle, text: "Use advanced AI to block malware" },
                { icon: CheckCircle, text: "Secure your network connections" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <item.icon className="w-6 h-6 text-blue-400" />
                  <span className="text-foreground">{item.text}</span>
                </div>
              ))}
              <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white mt-8 border-0 btn-curvy">
                Download Now
              </Button>
            </div>
            <div className="relative">
              <div className="w-full h-80 glass-card rounded-3xl flex items-center justify-center">
                <Shield className="w-32 h-32 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
