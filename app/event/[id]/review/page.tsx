'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function ReviewPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/agents/review', {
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
        <h1 className="text-2xl font-bold mb-6">⑥ 复盘沉淀</h1>

        {data?.comparison && (
          <div className="space-y-6">
            {/* Comparison Table */}
            <div className="bg-white rounded-lg border p-4">
              <h2 className="font-semibold mb-4">预测 vs 实际</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">指标</th>
                    <th className="text-right py-2">预测</th>
                    <th className="text-right py-2">实际</th>
                    <th className="text-right py-2">偏差</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(data.comparison).map(([key, vals]: [string, any]) => (
                    <tr key={key} className="border-b last:border-0">
                      <td className="py-2">{key}</td>
                      <td className="text-right">{vals.predicted}</td>
                      <td className="text-right font-medium">{vals.actual}</td>
                      <td className={`text-right ${vals.variance.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {vals.variance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Key Wins */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-medium text-green-800 mb-2">关键成果</h3>
              <ul className="space-y-1">
                {data.key_wins?.map((win: string, i: number) => (
                  <li key={i} className="text-sm text-green-700">✓ {win}</li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-medium text-amber-800 mb-2">改进建议</h3>
              <ul className="space-y-1">
                {data.improvements?.map((imp: string, i: number) => (
                  <li key={i} className="text-sm text-amber-700">· {imp}</li>
                ))}
              </ul>
            </div>

            {/* Feedback Status */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-sm text-blue-800">
                店长反馈 9/12 · 区总反馈已完成
              </div>
            </div>

            <div className="flex gap-3">
              <a href={`/event/${params.id}/feedback/manager`} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                填写反馈 →
              </a>
              <button className="px-4 py-2 border rounded hover:bg-slate-50">
                导出报告
              </button>
            </div>
          </div>
        )}
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
