import { NextRequest, NextResponse } from 'next/server';
import { mockData } from '@/lib/mock-loader';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const event = mockData.events.find(e => e.id === event_id);
  const history = mockData.history;

  const response = {
    agent: 'strategy',
    event_id: event_id || 'EVT-20260520-001',
    brief_generated: true,
    brief_title: event?.name || '周杰伦嘉年华演唱会·上海站作战简报',
    key_insights: [
      {
        title: '客流预测',
        value: '+28%',
        detail: '梅奔周边3km门店预计客流增长28%，基于历史案例加权预测'
      },
      {
        title: '主推SKU',
        value: '28个',
        detail: '应援周边12个 + 出行必备16个，重点配置发光应援棒'
      },
      {
        title: '作战窗口',
        value: 'T-7至T+2',
        detail: '建议7天前置备货，活动后2天持续观察长尾需求'
      }
    ],
    reasoning: [
      '基于林俊杰上海站(CASE-2024-001)和五月天北京站(CASE-2025-001)历史数据',
      '10万+人场次演唱会通常带来2.5-3倍动销提升',
      '应援周边缺货率历史平均12%，建议前置补货至150%安全库存'
    ],
    confidence: 0.89,
    signal_evidence: [
      { source: 'history_cases', data: '2个相似案例，平均动销提升2.85倍' },
      { source: 'elasticity_model', data: '周边门店弹性系数0.75-0.95' }
    ],
    recommended_action: '进入门店分组',
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
