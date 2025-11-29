'use client';

import { Globe, MapPin } from 'lucide-react';

export function Globe3D() {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
      {/* Main globe container */}
      <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 border border-primary-foreground/20 flex items-center justify-center overflow-hidden glass">
        {/* Globe icon */}
        <Globe className="w-32 h-32 text-muted animate-spin-slow" />
        
        {/* Connection points */}
        <div className="absolute top-16 left-20 w-3 h-3 bg-muted rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-16 w-3 h-3 bg-primary-foreground rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-20 left-32 w-3 h-3 bg-muted rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-16 right-24 w-3 h-3 bg-primary-foreground rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
        
        {/* Connection lines */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 320 320">
            <path
              d="M80 64 L240 128 L128 256 L192 64"
              stroke="hsl(var(--muted) / 0.3)"
              strokeWidth="2"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        </div>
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
  );
}