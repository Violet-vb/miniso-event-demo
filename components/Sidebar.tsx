'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Radio, FileText, Users, Truck, Monitor, BarChart3, MapPin, BookOpen, MessageSquare, LayoutGrid } from 'lucide-react';

const navItems = [
  {
    title: '当前事件',
    items: [
      { icon: Home, label: '总览仪表盘', href: '/' },
      { icon: Radio, label: '① 信号感知', href: '/event/EVT-20260520-001/brief' },
      { icon: FileText, label: '② 策略洞察', href: '/event/EVT-20260520-001/grouping' },
      { icon: Users, label: '③ 门店分组', href: '/event/EVT-20260520-001/grouping' },
      { icon: Truck, label: '④ 资源调度', href: '/event/EVT-20260520-001/dispatch' },
      { icon: Monitor, label: '⑤ 执行看板', href: '/event/EVT-20260520-001/monitor' },
      { icon: BarChart3, label: '⑥ 复盘沉淀', href: '/event/EVT-20260520-001/review' },
    ]
  },
  {
    title: '资产',
    items: [
      { icon: MapPin, label: '门店档案', href: '/stores' },
      { icon: BookOpen, label: '标准动作库', href: '/library' },
      { icon: MessageSquare, label: '反馈闭环', href: '/event/EVT-20260520-001/feedback/manager' },
    ]
  },
  {
    title: '架构',
    items: [
      { icon: LayoutGrid, label: 'IM 承载架构', href: '/carrier' },
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r flex flex-col h-screen">
      <div className="p-4 border-b">
        <div className="text-lg font-bold text-red-600">
          Mira<span className="text-slate-400">·</span>区域作战台
        </div>
        <div className="text-xs text-slate-500 mt-1">华东区 · 上海 · 32 家门店</div>
      </div>

      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-medium">
            李
          </div>
          <div>
            <div className="font-medium text-sm">李明</div>
            <div className="text-xs text-slate-500">区域经理</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-auto p-4">
        {navItems.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                        isActive
                          ? 'bg-red-50 text-red-600 font-medium'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
