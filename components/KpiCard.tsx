'use client';

import { ReactNode } from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  target: string;
  trend: string;
  icon: ReactNode;
  color: 'blue' | 'green' | 'red' | 'amber' | 'purple' | 'emerald';
}

const colorMap = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-green-50 text-green-600',
  red: 'bg-red-50 text-red-600',
  amber: 'bg-amber-50 text-amber-600',
  purple: 'bg-purple-50 text-purple-600',
  emerald: 'bg-emerald-50 text-emerald-600',
};

export function KpiCard({ title, value, target, trend, icon, color }: KpiCardProps) {
  const isPositive = trend.startsWith('+') || trend.startsWith('-') && trend.includes('pp');

  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500">{title}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
          <div className="text-xs text-slate-400 mt-1">{target}</div>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
      <div className={`text-xs mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {trend} 较上周
      </div>
    </div>
  );
}
