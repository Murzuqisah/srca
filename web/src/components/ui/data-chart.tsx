'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface DataChartProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  height?: string;
}

export function DataChart({
  title,
  subtitle,
  children,
  action,
  height = 'h-80',
}: DataChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl border border-slate-700/50 bg-slate-800/30 backdrop-blur-sm p-6"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className={height}>{children}</div>
    </motion.div>
  );
}
