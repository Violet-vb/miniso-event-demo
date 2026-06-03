'use client';

import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { useAppStore } from '@/lib/store';
import { BookOpen, CheckCircle } from 'lucide-react';

const sops = [
  {
    id: 'SOP-001',
    name: '入口3米堆头标准',
    category: '陈列规范',
    adoption_count: 1,
    from_event: '周杰伦演唱会',
    content: '主通道入口设置3米宽堆头，重点陈列应援周边+出行必备组合'
  },
  {
    id: 'SOP-002',
    name: '演唱会前置T-7备货',
    category: '库存管理',
    adoption_count: 2,
    from_event: '历史案例',
    content: '大型演唱会活动提前7天完成核心SKU备货至150%安全库存'
  }
];

export default function LibraryPage() {
  const { chatCollapsed, toggleChat } = useAppStore();

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-bold mb-6">标准动作库</h1>

        <div className="space-y-4">
          {sops.map((sop) => (
            <div key={sop.id} className="bg-white rounded-lg border p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium">{sop.name}</div>
                    <div className="text-sm text-slate-500">{sop.id} · {sop.category}</div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  已采纳 {sop.adoption_count} 次
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{sop.content}</p>
              <div className="mt-3 text-xs text-slate-400">来源: {sop.from_event}</div>
            </div>
          ))}
        </div>
      </main>

      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
