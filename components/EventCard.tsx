'use client';

import Link from 'next/link';
import { Event } from '@/lib/mock-loader';
import { Calendar, MapPin, Users } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const stageLabels: Record<string, string> = {
    signal: '信号感知',
    brief: '策略评估',
    grouping: '门店分组',
    dispatch: '资源调度',
    monitor: '执行闭环',
    review: '复盘沉淀',
  };

  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded font-medium">
              进行中
            </span>
            <span className="text-xs text-slate-500">
              当前阶段: {stageLabels[event.stage] || event.stage}
            </span>
          </div>
          <h3 className="text-lg font-bold mt-2">{event.name}</h3>
          <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {event.start_date} ~ {event.end_date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {event.venue}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {(event.expected_audience / 10000).toFixed(0)}万预计人次
            </span>
          </div>
        </div>

        <Link
          href={`/event/${event.id}/brief`}
          className="px-4 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600"
        >
          生成作战卡 →
        </Link>
      </div>
    </div>
  );
}
