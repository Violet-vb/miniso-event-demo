'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatDrawer } from '@/components/ChatDrawer';
import { StageProgress } from '@/components/StageProgress';
import { KpiCard } from '@/components/KpiCard';
import { EventCard } from '@/components/EventCard';
import { useAppStore } from '@/lib/store';
import { mockData } from '@/lib/mock-loader';
import { TrendingUp, Users, Package, AlertTriangle, Gauge, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const { chatCollapsed, toggleChat } = useAppStore();
  const [kpis, setKpis] = useState({
    footfall: { current: 12850, target: 12000, trend: '+7%' },
    velocity: { current: 1.28, target: 1.20, trend: '+6.6%' },
    stockout: { current: 0.05, target: 0.08, trend: '-3pp' },
    slowMoving: { current: 0.03, target: 0.05, trend: '-2pp' },
    efficiency: { current: 285, target: 260, trend: '+9.6%' },
    completion: { current: 0.94, target: 0.90, trend: '+4pp' }
  });

  const activeEvent = mockData.events.find(e => e.status === 'active');

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        {/* AI Onboarding Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-red-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm">✨</div>
          <div className="flex-1">
            <div className="font-medium">欢迎来到 AI 区域作战台</div>
            <div className="text-sm text-slate-600">
              AI 负责: 信号发现 / 策略推荐 / 分组建议 / 调度方案 / 实时监控 / 复盘沉淀 ·
              <b className="text-red-600">你负责: 所有下发 & 高风险动作的最终拍板</b>
            </div>
          </div>
          <button
            className="text-sm text-slate-500 hover:text-slate-700"
            onClick={() => alert('AI 能力边界\n\n✓ AI 能做\n· 扫描票务/天气/节假日等外部信号\n· 基于历史案例推荐策略/分组/调度\n· 监控实时动销并触发低风险自动动作\n· 生成复盘报告\n\n✗ AI 不会做\n· 自动下发 >100 件的调拨指令\n· 自动变更门店分组\n· 访问你授权之外的数据')}
          >
            📖 能力边界
          </button>
        </div>

        {/* Stage Progress */}
        <StageProgress currentStage="dispatch" />

        {/* Active Event */}
        {activeEvent && (
          <div className="mb-6">
            <EventCard event={activeEvent} />
          </div>
        )}

        {/* KPI Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <KpiCard
            title="实时客流"
            value={kpis.footfall.current.toLocaleString()}
            target={`目标: ${kpis.footfall.target.toLocaleString()}`}
            trend={kpis.footfall.trend}
            icon={<Users className="w-5 h-5" />}
            color="blue"
          />
          <KpiCard
            title="动销倍数"
            value={`×${kpis.velocity.current}`}
            target={`目标: ×${kpis.velocity.target}`}
            trend={kpis.velocity.trend}
            icon={<TrendingUp className="w-5 h-5" />}
            color="green"
          />
          <KpiCard
            title="缺货率"
            value={`${(kpis.stockout.current * 100).toFixed(0)}%`}
            target={`目标: ≤${(kpis.stockout.target * 100).toFixed(0)}%`}
            trend={kpis.stockout.trend}
            icon={<AlertTriangle className="w-5 h-5" />}
            color="red"
          />
          <KpiCard
            title="滞销率"
            value={`${(kpis.slowMoving.current * 100).toFixed(0)}%`}
            target={`目标: ≤${(kpis.slowMoving.target * 100).toFixed(0)}%`}
            trend={kpis.slowMoving.trend}
            icon={<Package className="w-5 h-5" />}
            color="amber"
          />
          <KpiCard
            title="坪效指数"
            value={kpis.efficiency.current}
            target={`目标: ${kpis.efficiency.target}`}
            trend={kpis.efficiency.trend}
            icon={<Gauge className="w-5 h-5" />}
            color="purple"
          />
          <KpiCard
            title="任务完成率"
            value={`${(kpis.completion.current * 100).toFixed(0)}%`}
            target={`目标: ${(kpis.completion.target * 100).toFixed(0)}%`}
            trend={kpis.completion.trend}
            icon={<CheckCircle className="w-5 h-5" />}
            color="emerald"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border p-4">
          <h3 className="font-medium mb-3">快捷操作</h3>
          <div className="flex gap-3">
            <a href="/event/EVT-20260520-001/brief" className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm">
              查看作战简报
            </a>
            <a href="/event/EVT-20260520-001/dispatch" className="px-4 py-2 border rounded hover:bg-slate-50 text-sm">
              资源调度
            </a>
            <a href="/event/EVT-20260520-001/monitor" className="px-4 py-2 border rounded hover:bg-slate-50 text-sm">
              执行监控
            </a>
          </div>
        </div>
      </main>

      <ChatDrawer collapsed={chatCollapsed} onToggle={toggleChat} />
    </div>
  );
}
