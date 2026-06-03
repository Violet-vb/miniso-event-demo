import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { store_id, sku_id, qty, event_id } = body;

  // Simulate 200ms processing delay
  await new Promise(resolve => setTimeout(resolve, 200));

  const orderId = `R${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

  return NextResponse.json({
    success: true,
    order_id: orderId,
    status: 'ordered',
    store_id,
    sku_id,
    qty,
    event_id,
    estimated_delivery: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    message: '补货单已创建，预计24小时内送达'
  });
}
