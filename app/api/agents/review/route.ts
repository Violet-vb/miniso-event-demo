import { NextRequest, NextResponse } from 'next/server';
import { mockData } from '@/lib/mock-loader';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const event = mockData.events.find(e => e.id === event_id);

  const response = {
    agent: 'review',
    event_id: event_id || 'EVT-20260520-001',
    review_complete: true,
    event_name: event?.name || '周杰伦嘉年华演唱会·上海站',
    comparison: {
      footfall: { predicted: 1.22, actual: 1.28, variance: '+6%' },
      sales_lift: { predicted: 1.20, actual: 1.28, variance: '+6.6%' },
      stockout_rate: { predicted: 0.08, actual: 0.05, variance: '-3pp' },
      inventory_turnover: { predicted: 3.5, actual: 3.8, variance: '+0.3' }
    },
    variance_analysis: [
      { metric: '客流', reason: '热搜流量溢出，实际+28% vs 预测+22%' },
      { metric: '动销', reason: '梅奔入口堆头效果显著' },
      { metric: '缺货', reason: '前置补货生效，实际缺货率5%低于预测8%' }
    ],
    key_wins: [
      'A档门店平均动销提升3.2倍，超预期',
      'AI补货建议采纳率94%，缺货控制良好',
      '自动调拨节省人工审批时间约40%'
    ],
    improvements: [
      'B档门店S017表现仍低于预期，建议下调弹性系数',
      '应援棒T-3出现临时断货，建议前置至T-5',
      '店长反馈照片验收流程可优化'
    ],
    sop_candidates: [
      { id: 'SOP-001', name: '入口3米堆头标准', adoption_count: 1 }
    ],
    reasoning: [
      '综合预测vs实际，整体偏差在±10%以内',
      '核心SKU补货策略有效，建议固化为SOP',
      '边界门店(S015/S017)的评分模型需校准'
    ],
    confidence: 0.90,
    signal_evidence: [
      { source: 'pos_actual', data: 'T-7至T+2完整销售数据' },
      { source: 'manager_feedback', data: '店长反馈9/12，区总反馈已完成' }
    ],
    recommended_action: '填写事件反馈',
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
