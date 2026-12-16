import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';

function genId() {
  const s = Math.random().toString(36).slice(2, 8).toUpperCase();
  return 'DW-' + s;
}

export async function POST(req: Request) {
  try {
    const b = await req.json();
    if (!b.name || !b.phone || !b.address || !Array.isArray(b.items) || b.items.length === 0) {
      return NextResponse.json({ error: '필수값 누락' }, { status: 400 });
    }
    const id = genId();
    const row = {
      id: id,
      name: String(b.name).trim(),
      phone: String(b.phone).trim(),
      email: b.email || null,
      address: String(b.address).trim(),
      items: b.items,
      subtotal: Number(b.subtotal) || 0,
      discount: Number(b.discount) || 0,
      shipping: Number(b.shipping) || 0,
      total: Number(b.total) || 0,
      coupon: b.coupon || null,
      status: '입금대기',
    };
    const { error } = await supabaseAdmin.from('orders').insert(row);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ id: id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const phone = searchParams.get('phone') || '';
  if (!id) {
    return NextResponse.json({ error: 'id 필요' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: '주문 없음' }, { status: 404 });
  }

  const a = phone.replace(/\D/g, '').slice(-4);
  const b = data.phone.replace(/\D/g, '').slice(-4);
  if (a === b) {
    return NextResponse.json(data);
  }

  const masked = {
    ...data,
    name: data.name ? data.name.slice(0, 1) + '**' : '',
    phone: data.phone ? data.phone.slice(0, 3) + '-****-' + data.phone.slice(-4) : '',
    address: data.address ? data.address.slice(0, 6) + ' ***' : '',
  };
  return NextResponse.json(masked);
}