'use client';

export function SkeletonFeatureCard() {
  return (
    <div className="glass-card p-6 rounded-2xl animate-pulse">
      <div className="w-12 h-12 bg-muted/20 rounded-xl mb-4"></div>
      <div className="h-6 bg-primary-foreground/20 rounded mb-3"></div>
      <div className="space-y-2">
        <div className="h-4 bg-primary-foreground/10 rounded"></div>
        <div className="h-4 bg-primary-foreground/10 rounded w-3/4"></div>
      </div>
    </div>
  );
}