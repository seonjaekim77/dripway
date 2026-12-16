import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const b = await req.json();
  const id = String(b.id || '');
  const phone = String(b.phone || '');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });

  const { data, error } = await supabaseAdmin.from('orders').select('*').eq('id', id).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'not found' }, { status: 404 });

  const a = phone.replace(/\D/g, '').slice(-4);
  const c = String(data.phone || '').replace(/\D/g, '').slice(-4);
  if (a && a !== c) return NextResponse.json({ error: 'phone mismatch' }, { status: 403 });

  if (data.status !== '입금대기') {
    return NextResponse.json({ error: 'cannot cancel' }, { status: 400 });
  }

  const { error: e2 } = await supabaseAdmin.from('orders').update({ status: '취소됨' }).eq('id', id);
  if (e2) return NextResponse.json({ error: e2.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}