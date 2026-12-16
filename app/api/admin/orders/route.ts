import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';

function isAdmin(req: Request) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/dw_admin=([^;]+)/);
  return !!m && m[1] === process.env.ADMIN_PASSWORD;
}

export async function GET(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data || []);
}

export async function PATCH(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const b = await req.json();
  if (!b.id) return NextResponse.json({ error: 'id 필요' }, { status: 400 });

  const patch: any = {};
  if (b.status) patch.status = b.status;
  if (b.tracking_company !== undefined) patch.tracking_company = b.tracking_company || null;
  if (b.tracking_no !== undefined) patch.tracking_no = b.tracking_no || null;
  if (b.status === '입금확인' && !b.paid_at) patch.paid_at = new Date().toISOString();

  const { error } = await supabaseAdmin.from('orders').update(patch).eq('id', b.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}