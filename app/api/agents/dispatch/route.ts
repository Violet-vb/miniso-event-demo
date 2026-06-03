import { NextRequest, NextResponse } from 'next/server';
import { mockData } from '@/lib/mock-loader';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const response = {
    agent: 'dispatch',
    event_id: event_id || 'EVT-20260520-001',
    dispatch_plan_generated: true,
    transfers: [
      {
        id: 'TX-001',
        from_store: 'S015',
        to_store: 'S001',
        sku_id: 'IP-ZJL-001',
        qty: 50,
        reason: 'S015库存低于安全线，S001为核心增量店需优先保障',
        gap_prediction: '预计缺口80件，调入50件后缺口30件',
        eta: 'T-6天内送达',
        confidence: 0.89
      },
      {
        id: 'TX-002',
        from_store: 'S017',
        to_store: 'S002',
        sku_id: 'IP-ZJL-001',
        qty: 30,
        reason: 'S017历史弹性低，S002为龙阳路枢纽店',
        gap_prediction: '预计缺口45件，调入30件后缺口15件',
        eta: 'T-5天内送达',
        confidence: 0.85
      },
      {
        id: 'TX-003',
        from_store: 'WAREHOUSE',
        to_store: 'S001',
        sku_id: 'IP-ZJL-002',
        qty: 100,
        reason: '全渠道补货，S001为旗舰展示店',
        gap_prediction: '预计需求200件，已本地库存100件，补货100件',
        eta: 'T-4天内送达',
        confidence: 0.92
      }
    ],
    ai_replenish_suggestions: [
      {
        store_id: 'S012',
        sku_id: 'IP-ZJL-001',
        sku_name: '周杰伦应援棒',
        suggested_qty: 150,
        basis: '基于客流预测+历史弹性+当前库存缺口',
        gap_prediction: '预计3天售出180件，当前库存30件，缺口150件',
        eta: '2026-05-19 14:00前送达',
        confidence: 0.89,
        reasoning_hash: 'a3f2b1'
      }
    ],
    reasoning: [
      '优先保障A档门店150%安全库存',
      '从C档低弹性门店和仓库双向调拨',
      '应援棒为核心SKU，建议前置至T-5'
    ],
    confidence: 0.88,
    signal_evidence: [
      { source: 'inventory_snapshot', data: '32店×60SKU实时库存' },
      { source: 'demand_forecast', data: '基于弹性模型预测各店需求' }
    ],
    recommended_action: '确认下发执行',
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
