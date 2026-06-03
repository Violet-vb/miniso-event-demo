import { NextRequest, NextResponse } from 'next/server';
import { mockData } from '@/lib/mock-loader';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const stores = mockData.stores;

  // Group stores by elasticity
  const groupA = stores.filter(s => s.elasticity >= 0.75).map(s => s.id); // 6家
  const groupB = stores.filter(s => s.elasticity >= 0.60 && s.elasticity < 0.75).map(s => s.id); // 14家
  const groupC = stores.filter(s => s.elasticity < 0.60).map(s => s.id); // 12家

  const response = {
    agent: 'grouping',
    event_id: event_id || 'EVT-20260520-001',
    grouping_complete: true,
    groups: {
      A: {
        name: '核心增量店',
        count: groupA.length,
        store_ids: groupA,
        strategy: '重点投入，150%备货，入口堆头',
        expected_lift: '2.5-3.5x'
      },
      B: {
        name: '连带增量店',
        count: groupB.length,
        store_ids: groupB,
        strategy: '适度投入，120%备货，关联陈列',
        expected_lift: '1.5-2.0x'
      },
      C: {
        name: '常规观察店',
        count: groupC.length,
        store_ids: groupC,
        strategy: '常规运营，100%备货，数据监测',
        expected_lift: '1.0-1.3x'
      }
    },
    edge_cases: [
      { store_id: 'S015', issue: '距场馆4.2km但评分0.58，可能被低估', suggestion: '考虑地铁17号线因素' },
      { store_id: 'S017', issue: '历史演唱会表现疲软', suggestion: '维持C档或人工复核' }
    ],
    reasoning: [
      '基于三维评分：距离场馆(40%) + 商圈类型(30%) + 历史弹性(30%)',
      'A档门店均为场馆周边3km内或交通枢纽店',
      'S015/S017为边界案例，建议人工复核'
    ],
    confidence: 0.87,
    signal_evidence: [
      { source: 'geo_distance', data: '基于梅奔中心坐标计算直线距离' },
      { source: 'sales_elasticity', data: '过去12个月大促弹性系数' }
    ],
    recommended_action: '进入资源调度',
    adoption_hints: [
      '↩ 基于李总上次反馈，S017从B档调至C档'
    ],
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
