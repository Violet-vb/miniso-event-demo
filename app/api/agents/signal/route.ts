import { NextRequest, NextResponse } from 'next/server';
import { mockData } from '@/lib/mock-loader';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { event_id } = body;

  const event = mockData.events.find(e => e.id === event_id);

  // Mock AI response
  const response = {
    agent: 'signal',
    event_id: event_id || 'EVT-20260520-001',
    signal_detected: true,
    signal_type: 'concert',
    signal_name: event?.name || '周杰伦嘉年华演唱会·上海站',
    reasoning: [
      '大麦票务API显示5月20-22日梅奔中心将举办周杰伦演唱会，预计12万人次',
      '历史相似案例（林俊杰上海站）显示演唱会期间周边门店动销提升2.6倍',
      '当前处于T-23天，建议立即启动作战准备'
    ],
    confidence: 0.95,
    signal_evidence: [
      { source: 'damai_api', data: 'event_id: 20260520, venue: 梅奔, capacity: 120000' },
      { source: 'weather', data: '5.20-5.22晴转多云，适宜户外活动' },
      { source: 'history', data: 'CASE-2024-001相似度0.82' }
    ],
    recommended_action: '生成作战简报',
    timestamp: new Date().toISOString()
  };

  return NextResponse.json(response);
}
