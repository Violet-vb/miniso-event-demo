'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function DispatchPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/agents/dispatch', {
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
        <h1 className="text-2xl font-bold mb-6">④ 资源调度</h1>

        {data?.transfers && (
          <div className="space-y-6">
            <h2 className="font-semibold">调拨方案</h2>
            <div className="space-y-3">
              {data.transfers.map((tx: any) => (
                <div key={tx.id} className="bg-white rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{tx.from_store} → {tx.to_store}</div>
                      <div className="text-sm text-slate-500">{tx.sku_id} · {tx.qty}件</div>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                      置信度 {(tx.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-2">{tx.reason}</div>
                </div>
              ))}
            </div>

            <h2 className="font-semibold mt-6">AI 补货建议</h2>
            {data.ai_replenish_suggestions?.map((sugg: any) => (
              <div key={sugg.sku_id} className="bg-white rounded-lg border p-4 border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">[{sugg.sku_name}] {sugg.suggested_qty}件</div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                    置信度 {(sugg.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="text-sm text-slate-500">{sugg.basis}</div>
                <div className="text-xs text-slate-400 mt-1">预计送达: {sugg.eta}</div>
                <button
                  className="mt-3 px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                  onClick={() => alert(`补货单创建: ${sugg.suggested_qty}件 ${sugg.sku_name}`)}
                >
                  一键补货
                </button>
              </div>
            ))}

            <div className="flex gap-3">
              <a href={`/event/${params.id}/monitor`} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                确认下发执行 →
              </a>
              <button className="px-4 py-2 border rounded hover:bg-slate-50">修改方案</button>
            </div>
          </div>
        )}
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
