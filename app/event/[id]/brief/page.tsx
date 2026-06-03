'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function BriefPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/agents/strategy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event_id: params.id })
    })
      .then(r => r.json())
      .then(setData);
  }, [params.id]);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-bold mb-6">② 策略洞察 - 作战简报</h1>

        {data && (
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{data.brief_title}</h2>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                置信度: {(data.confidence * 100).toFixed(0)}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {data.key_insights?.map((insight: any, i: number) => (
                <div key={i} className="bg-slate-50 rounded-lg p-4">
                  <div className="text-sm text-slate-500">{insight.title}</div>
                  <div className="text-2xl font-bold text-red-600">{insight.value}</div>
                  <div className="text-xs text-slate-500 mt-1">{insight.detail}</div>
                </div>
              ))}
            </div>

            <details className="mb-4">
              <summary className="cursor-pointer text-sm text-slate-600">查看 AI 推理过程</summary>
              <div className="mt-2 p-4 bg-slate-50 rounded text-sm space-y-2">
                {data.reasoning?.map((r: string, i: number) => (
                  <div key={i}>· {r}</div>
                ))}
              </div>
            </details>

            <div className="flex gap-3">
              <a href={`/event/${params.id}/grouping`} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                采纳并进入分组 →
              </a>
              <button className="px-4 py-2 border rounded hover:bg-slate-50">修改策略</button>
              <button className="px-4 py-2 border rounded hover:bg-slate-50 text-slate-500">拒绝</button>
            </div>
          </div>
        )}
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
