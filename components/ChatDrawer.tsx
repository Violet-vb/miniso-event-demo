'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { ChevronLeft, ChevronRight, ShoppingCart, MessageCircle, Bot } from 'lucide-react';

export function ChatDrawer({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const [activeTab, setActiveTab] = useState<'store' | 'event' | 'bot'>('store');
  const { userId } = useAppStore();

  if (collapsed) {
    return (
      <div className="w-12 bg-slate-100 border-l flex flex-col items-center py-4 relative">
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center hover:bg-slate-50"
          title="展开群聊"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="mt-4 text-2xl opacity-60">💬</div>
        <div className="mt-2 text-xs text-slate-500 rotate-90 whitespace-nowrap origin-center">
          经营群
        </div>
      </div>
    );
  }

  return (
    <aside className="w-80 bg-slate-100 border-l flex flex-col h-screen">
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -left-6 top-4 w-6 h-8 bg-white border border-r-0 rounded-l-md shadow-sm flex items-center justify-center hover:bg-slate-50 z-10"
        title="收起群聊"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Group Header */}
      <div className="bg-white p-3 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-red-500 text-white flex items-center justify-center text-sm">
            🛒
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate">AI质检测试门店【经营群】</div>
            <div className="text-xs text-slate-500">一店一群样板间 · 8人</div>
          </div>
        </div>
        <div className="flex gap-2 mt-2">
          <span className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-full">📌 群公告</span>
          <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">🧾 产品介绍</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b">
        {[
          { id: 'store', label: '🏪 常驻店群', icon: ShoppingCart },
          { id: 'event', label: '📣 520事件群', icon: MessageCircle },
          { id: 'bot', label: '🤖 经理1v1', icon: Bot },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 px-2 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Chat Content */}
      <div className="flex-1 overflow-auto p-3">
        {activeTab === 'store' && <StoreChat />}
        {activeTab === 'event' && <EventChat />}
        {activeTab === 'bot' && <BotChat userId={userId} />}
      </div>

      {/* Bottom Menu */}
      <div className="bg-white border-t flex">
        {['📦 常用系统', '🏪 门店经营', '📚 知识中心'].map((item, i) => (
          <button key={i} className="flex-1 py-2 text-xs text-slate-600 hover:bg-slate-50">
            {item}
          </button>
        ))}
      </div>
    </aside>
  );
}

function StoreChat() {
  return (
    <div className="space-y-4">
      <div className="text-center text-xs text-slate-400 my-4">2026年4月28日 周二</div>

      {/* AI Task Card */}
      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <div className="p-3 border-b bg-gradient-to-r from-red-50 to-pink-50">
          <div className="font-medium text-sm text-red-700">
            <span className="text-blue-600">[数据上报]</span> 【周期任务】样板间演示专用
          </div>
        </div>
        <div className="p-3">
          <div className="text-xs text-slate-500 mb-2">任务内容：每日销售数据上报</div>
          <div className="flex gap-2 mt-3">
            <button className="flex-1 py-1.5 bg-blue-500 text-white text-xs rounded hover:bg-blue-600">
              立即处理
            </button>
            <button className="flex-1 py-1.5 border text-xs rounded hover:bg-slate-50">
              查看详情
            </button>
          </div>
        </div>
        <div className="px-3 py-2 bg-slate-50 text-xs text-slate-500 border-t">
          待处理 · 创建于 10:30
        </div>
      </div>
    </div>
  );
}

function EventChat() {
  return (
    <div className="space-y-4">
      <div className="text-center text-xs text-slate-400 my-4">520 演唱会事件群</div>

      {/* AI Replenish Card */}
      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <div className="p-3 border-b">
          <div className="font-medium text-sm">
            <span className="text-blue-600">[一键补货]</span> 梅奔店应援棒 AI 补货建议
          </div>
        </div>

        <div className="px-3 py-2 bg-blue-50 text-xs text-slate-600">
          AI 推理置信度 0.89
        </div>

        <div className="p-3 space-y-2">
          <div className="text-xs">
            <span className="text-slate-500">@李明-区总 @张维刚 @刘智 @王敏</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="text-slate-500">SKU</div>
              <div>周杰伦应援棒</div>
            </div>
            <div>
              <div className="text-slate-500">建议数量</div>
              <div className="font-medium">150 件</div>
            </div>
            <div>
              <div className="text-slate-500">补货依据</div>
              <div>客流预测+弹性模型</div>
            </div>
            <div>
              <div className="text-slate-500">预计缺口</div>
              <div className="text-red-500">180件(3天)</div>
            </div>
            <div className="col-span-2">
              <div className="text-slate-500">预计送达</div>
              <div>2026-05-19 14:00前</div>
            </div>
          </div>

          <button
            className="w-full py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 mt-2"
            onClick={() => {
              alert('🚀 跳转到客户补货系统(模拟)\n\n订单: R2026052000123\n状态: 已下单');
            }}
          >
            ✓ 一键补货 150 件
          </button>

          <div className="flex gap-2">
            <button className="flex-1 py-1.5 border text-xs rounded hover:bg-slate-50">
              修改数量
            </button>
            <button className="flex-1 py-1.5 border text-xs rounded hover:bg-slate-50">
              ⏸ 暂缓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BotChat({ userId }: { userId: string }) {
  return (
    <div className="space-y-4">
      <div className="text-center text-xs text-slate-400 my-4">🧞 我的助理</div>

      <div className="flex gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white flex items-center justify-center text-sm">
          ✨
        </div>
        <div className="flex-1 bg-white rounded-lg p-3 text-sm">
          <p>早上好！今天你有3件事需要关注：</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>• 审批520演唱会补货申请（高优先级）</li>
            <li>• 查看梅雨季节备货方案</li>
            <li>• 昨日遗漏：S015店反馈待处理</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
