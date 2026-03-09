'use client';

import { motion } from 'framer-motion';

interface StatusIndicatorProps {
  status: 'online' | 'warning' | 'offline' | 'maintenance';
  label?: string;
  showPulse?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig = {
  online: {
    color: 'bg-emerald-500',
    text: 'text-emerald-400',
    label: 'Online',
  },
  warning: {
    color: 'bg-amber-500',
    text: 'text-amber-400',
    label: 'Warning',
  },
  offline: {
    color: 'bg-red-500',
    text: 'text-red-400',
    label: 'Offline',
  },
  maintenance: {
    color: 'bg-blue-500',
    text: 'text-blue-400',
    label: 'Maintenance',
  },
};

const sizeClasses = {
  sm: 'w-2 h-2',
  md: 'w-3 h-3',
  lg: 'w-4 h-4',
};

export function StatusIndicator({
  status,
  label,
  showPulse = true,
  size = 'md',
}: StatusIndicatorProps) {
  const config = statusConfig[status];
  const displayLabel = label || config.label;

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className={`${sizeClasses[size]} ${config.color} rounded-full`} />
        {showPulse && (
          <motion.div
            className={`absolute inset-0 ${config.color} rounded-full`}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>
      {displayLabel && (
        <span className={`text-sm font-medium ${config.text}`}>{displayLabel}</span>
      )}
    </div>
  );
}
