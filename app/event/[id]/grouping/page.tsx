'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function GroupingPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/agents/grouping', {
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
        <h1 className="text-2xl font-bold mb-6">③ 门店分组</h1>

        {data?.groups && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(data.groups).map(([key, group]: [string, any]) => (
                <div key={key} className="bg-white rounded-lg border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{key}档: {group.name}</h3>
                    <span className="text-2xl font-bold text-red-600">{group.count}家</span>
                  </div>
                  <div className="text-sm text-slate-500 mb-2">{group.strategy}</div>
                  <div className="text-xs text-green-600">预计动销: {group.expected_lift}</div>
                </div>
              ))}
            </div>

            {data.adoption_hints?.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="text-sm font-medium text-amber-800">反馈采纳</div>
                {data.adoption_hints.map((hint: string, i: number) => (
                  <div key={i} className="text-sm text-amber-700 mt-1">{hint}</div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <a href={`/event/${params.id}/dispatch`} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                确认分组，进入调度 →
              </a>
              <button className="px-4 py-2 border rounded hover:bg-slate-50">调整分组</button>
            </div>
          </div>
        )}
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
