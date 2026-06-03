import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const response = {
    agent: 'monitoring',
    event_id: event_id || 'EVT-20260520-001',
    monitoring_active: true,
    real_time_kpis: {
      footfall: { current: 12850, target: 12000, status: 'above_target' },
      sales_velocity: { current: 1.28, target: 1.20, status: 'above_target' },
      stockout_rate: { current: 0.05, target: 0.08, status: 'below_target' },
      slow_moving_rate: { current: 0.03, target: 0.05, status: 'below_target' },
      space_efficiency: { current: 285, target: 260, status: 'above_target' },
      task_completion: { current: 0.94, target: 0.90, status: 'above_target' }
    },
    alerts: [
      {
        level: 'warning',
        store_id: 'S003',
        message: '应援棒库存降至20件，低于安全线',
        auto_action: '已触发调拨S005→S003 30件',
        timestamp: '2026-05-20T10:23:00Z'
      }
    ],
    auto_actions: [
      {
        id: 'AUTO-001',
        type: 'replenish',
        description: 'S005→S002调拨FAN-001 200件',
        trigger: '库存低于阈值',
        timestamp: '2026-05-20T08:24:00Z',
        reversible: true
      }
    ],
    reasoning: [
      '实时同步POS数据，每5分钟更新KPI',
      '库存低于阈值自动触发调拨（<100件需人工确认）',
      '所有自动操作写入审计日志，30分钟内可撤销'
    ],
    confidence: 0.92,
    signal_evidence: [
      { source: 'pos_realtime', data: '每5分钟同步' },
      { source: 'photo_verification', data: '店长已上传堆头照片' }
    ],
    recommended_action: '继续监控，进入复盘',
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
