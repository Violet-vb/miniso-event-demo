'use client';

import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { mockData } from '@/lib/mock-loader';
import { MapPin, User } from 'lucide-react';

export default function StoresPage() {
  const { chatCollapsed, toggleChat } = useAppStore();

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-bold mb-6">门店档案</h1>

        <div className="bg-white rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left py-3 px-4">门店</th>
                <th className="text-left py-3 px-4">店长</th>
                <th className="text-left py-3 px-4">档位</th>
                <th className="text-right py-3 px-4">弹性系数</th>
              </tr>
            </thead>
            <tbody>
              {mockData.stores.map((store) => (
                <tr key={store.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <div>
                        <div className="font-medium">{store.name}</div>
                        <div className="text-xs text-slate-500">{store.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      {store.manager_name}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      store.district_type === 'A' ? 'bg-red-100 text-red-700' :
                      store.district_type === 'B' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {store.district_type}档
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {store.elasticity.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
