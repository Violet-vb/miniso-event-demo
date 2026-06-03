# MINISO 区域作战台 Demo

AI 驱动的门店经营管理系统，模拟名创优品区域经理在演唱会事件场景下，通过 6 个 AI Agent + 飞书群完成 32 家门店的 72 小时增长闭环。

## 技术栈

- Next.js 14 (App Router)
- TypeScript 5
- Tailwind CSS + shadcn/ui
- Zustand (状态管理)
- Recharts (数据可视化)

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build
```

访问 http://localhost:3000

## 6 幕演示路径

1. **总览仪表盘** `/` - 查看 520 演唱会事件卡 + 6 阶段进度条
2. **策略洞察** `/event/EVT-20260520-001/brief` - AI 生成作战简报
3. **门店分组** `/event/EVT-20260520-001/grouping` - A/B/C 三档分组
4. **资源调度** `/event/EVT-20260520-001/dispatch` - 调拨方案 + AI 补货建议
5. **执行看板** `/event/EVT-20260520-001/monitor` - 实时 KPI 监控
6. **复盘沉淀** `/event/EVT-20260520-001/review` - 差异分析
7. **反馈闭环** `/event/EVT-20260520-001/feedback/manager` - 区总反馈

## 核心功能

- 6 个 AI Agent (信号感知/策略洞察/分组推荐/调度决策/运营管控/复盘洞察)
- 飞书群抽屉 (可展开/折叠)
- AI 补货卡片 (5 字段推理 + OMS 跳转)
- 反馈闭环 (RLHF-ready)
- 23 项能力验收清单

## 数据

所有数据基于 `/data/*.json` Mock，离线可运行：
- 32 家门店
- 3 个事件 (520 演唱会 / 梅雨周 / 端午)
- 60 个 SKU
- 历史相似案例

## License

MIT
