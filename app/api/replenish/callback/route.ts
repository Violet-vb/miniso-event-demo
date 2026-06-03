import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { order_id, status, signature } = body;

  // Verify HMAC signature (simplified for demo)
  const isValidSignature = signature && signature.startsWith('HMAC');

  if (!isValidSignature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  return NextResponse.json({
    success: true,
    order_id,
    status: status || 'delivered',
    received_at: new Date().toISOString(),
    message: 'Callback received and processed'
  });
}
