'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useState } from 'react';

export default function ManagerFeedbackPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [ratings, setRatings] = useState({
    overall: 4,
    strategy: 4,
    grouping: 4,
    dispatch: 4,
    monitor: 4
  });

  const handleSubmit = () => {
    alert('反馈已提交，将用于校准下次事件的 AI 策略');
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-bold mb-6">区总反馈</h1>

        <div className="bg-white rounded-lg border p-6 max-w-2xl">
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">整体满意度</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRatings({ ...ratings, overall: star })}
                  className={`text-2xl ${star <= ratings.overall ? 'text-amber-400' : 'text-slate-200'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { key: 'strategy', label: '策略准确性' },
              { key: 'grouping', label: '分组合理性' },
              { key: 'dispatch', label: '调度效率' },
              { key: 'monitor', label: '监控及时性' }
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-2">{label}</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRatings({ ...ratings, [key]: star })}
                      className={`text-lg ${star <= (ratings as any)[key] ? 'text-amber-400' : 'text-slate-200'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">改进建议</label>
            <textarea
              className="w-full border rounded-lg p-3 text-sm"
              rows={4}
              placeholder="请描述本次事件中 AI 建议最不合理的地方..."
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">阈值调整建议</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500">自动调拨上限</label>
                <input type="number" defaultValue={100} className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-slate-500">缺货预警阈值</label>
                <input type="number" defaultValue={0.15} step={0.01} className="w-full border rounded p-2 text-sm" />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              提交反馈
            </button>
            <a href="/" className="px-4 py-2 border rounded hover:bg-slate-50">
              返回首页
            </a>
          </div>
        </div>
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
