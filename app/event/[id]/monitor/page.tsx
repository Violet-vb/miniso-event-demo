'use client';

import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { useEffect, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle } from 'lucide-react';

export default function MonitorPage() {
  const params = useParams();
  const { chatCollapsed, toggleChat } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/agents/monitoring', {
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
        <h1 className="text-2xl font-bold mb-6">⑤ 执行看板</h1>

        {data?.real_time_kpis && (
          <div className="space-y-6">
            {/* Real-time KPIs */}
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(data.real_time_kpis).map(([key, kpi]: [string, any]) => (
                <div key={key} className="bg-white rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">{key}</span>
                    {kpi.status === 'above_target' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : kpi.status === 'below_target' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Activity className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                  <div className="text-2xl font-bold mt-2">
                    {typeof kpi.current === 'number' && kpi.current < 1
                      ? `${(kpi.current * 100).toFixed(0)}%`
                      : kpi.current}
                  </div>
                  <div className="text-xs text-slate-400">目标: {kpi.target}</div>
                </div>
              ))}
            </div>

            {/* Alerts */}
            {data.alerts?.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h3 className="font-medium text-amber-800 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  实时预警
                </h3>
                {data.alerts.map((alert: any, i: number) => (
                  <div key={i} className="mt-2 text-sm text-amber-700">
                    <div>{alert.message}</div>
                    <div className="text-xs text-amber-600">{alert.auto_action}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Auto Actions */}
            {data.auto_actions?.length > 0 && (
              <div className="bg-white rounded-lg border p-4">
                <h3 className="font-medium mb-3">自动处理记录</h3>
                {data.auto_actions.map((action: any) => (
                  <div key={action.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <div className="text-sm">{action.description}</div>
                      <div className="text-xs text-slate-500">触发: {action.trigger}</div>
                    </div>
                    {action.reversible && (
                      <button className="px-3 py-1 text-sm border rounded hover:bg-slate-50">
                        撤销
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <a href={`/event/${params.id}/review`} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                进入复盘 →
              </a>
            </div>
          </div>
        )}
      </main>
      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
