'use client';

import { useAppStore, EventStage } from '@/lib/store';

const stages: { id: EventStage; label: string; num: string }[] = [
  { id: 'signal', label: '信号出现', num: '01' },
  { id: 'brief', label: '策略评估', num: '02' },
  { id: 'grouping', label: '门店分组', num: '03' },
  { id: 'dispatch', label: '资源调度', num: '04' },
  { id: 'monitor', label: '执行闭环', num: '05' },
  { id: 'review', label: '复盘沉淀', num: '06' },
];

export function StageProgress({ currentStage }: { currentStage: EventStage }) {
  const { setStage } = useAppStore();
  const currentIndex = stages.findIndex(s => s.id === currentStage);

  return (
    <div className="bg-white rounded-lg border p-4 mb-6">
      <div className="flex items-center justify-between">
        {stages.map((stage, index) => {
          const isActive = index === currentIndex;
          const isCompleted = index < currentIndex;
          const isPending = index > currentIndex;

          return (
            <div key={stage.id} className="flex items-center">
              <button
                onClick={() => setStage(stage.id)}
                className={`flex flex-col items-center gap-1 px-2 py-1 rounded transition-colors ${
                  isActive
                    ? 'text-red-600'
                    : isCompleted
                    ? 'text-slate-600'
                    : 'text-slate-400'
                }`}
              >
                <span
                  className={`text-xs font-medium ${
                    isActive ? 'text-red-600' : ''
                  }`}
                >
                  {stage.num}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isActive
                      ? 'bg-red-500 text-white'
                      : isCompleted
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? '✓' : stage.num}
                </span>
                <span className="text-xs">{stage.label}</span>
              </button>

              {index < stages.length - 1 && (
                <div
                  className={`w-8 h-0.5 mx-1 ${
                    isCompleted ? 'bg-slate-300' : 'bg-slate-100'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
