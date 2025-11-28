'use client';

import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  badge?: {
    label: string;
    variant?: 'default' | 'secondary' | 'outline' | 'destructive';
  };
  borderColor?: 'primary' | 'amber' | 'green' | 'red' | 'blue' | 'purple';
  iconBgColor?: string;
  iconColor?: string;
}

const borderColorMap = {
  primary: 'border-l-primary',
  amber: 'border-l-amber-600',
  green: 'border-l-green-600',
  red: 'border-l-red-600',
  blue: 'border-l-blue-600',
  purple: 'border-l-purple-600',
};

const iconBgColorMap = {
  primary: 'bg-primary/10',
  amber: 'bg-amber-600/10',
  green: 'bg-green-600/10',
  red: 'bg-red-600/10',
  blue: 'bg-blue-600/10',
  purple: 'bg-purple-600/10',
};

const iconColorMap = {
  primary: 'text-primary',
  amber: 'text-amber-600',
  green: 'text-green-600',
  red: 'text-red-600',
  blue: 'text-blue-600',
  purple: 'text-purple-600',
};

export function StatCard({
  title,
  value,
  icon,
  trend,
  badge,
  borderColor = 'primary',
  iconBgColor = 'bg-primary/10',
  iconColor = 'text-primary',
}: StatCardProps) {
  return (
    <Card
      className={`p-6 border-l-4 ${borderColorMap[borderColor]} bg-card/50 backdrop-blur-sm`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-3">
              <span
                className={`w-3 h-3 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}
              >
                {trend.isPositive ? '↑' : '↓'}
              </span>
              <span
                className={`text-xs ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}
              >
                {trend.value}
              </span>
            </div>
          )}
          {badge && <Badge className="mt-3">{badge.label}</Badge>}
        </div>
        <div className={`p-3 ${iconBgColor} rounded-lg`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </Card>
  );
}
