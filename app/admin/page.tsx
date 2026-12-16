'use client';
import { useEffect, useState } from 'react';

const STEPS = ['입금대기', '입금확인', '배송준비', '배송중', '배송완료'];

export default function AdminPage() {
  const [pw, setPw] = useState('');
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await fetch('/api/admin/orders', { cache: 'no-store' });
    if (res.status === 401) { setAuthed(false); return; }
    const data = await res.json();
    if (Array.isArray(data)) { setOrders(data); setAuthed(true); }
  }

  useEffect(() => { load(); }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    if (!res.ok) { setMsg('비밀번호가 틀립니다.'); return; }
    setMsg('');
    load();
  }

  async function update(id: string, patch: any) {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) load();
    else alert('저장 실패');
  }

  if (!authed) {
    return (
      <div className="pt-32 max-w-sm mx-auto px-6">
        <h1 className="text-3xl font-black italic mb-6">관리자 로그인</h1>
        <form onSubmit={login} className="space-y-4">
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
            placeholder="관리자 비밀번호"
          />
          {msg && <p className="text-sm text-[#ff1e1e]">{msg}</p>}
          <button className="btn-blood w-full py-4 rounded-sm">로그인</button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-5xl mx-auto px-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black italic">주문 관리 ({orders.length})</h1>
        <button onClick={load} className="btn-ghost px-4 py-2 text-sm rounded-sm">새로고침</button>
      </div>

      {orders.length === 0 ? (
        <p className="text-gray-500">주문이 없습니다.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="border border-white/10 p-5">
              <div className="flex flex-wrap justify-between gap-3 mb-3">
                <div>
                  <p className="font-bold">{o.id}</p>
                  <p className="text-xs text-gray-500">{new Date(o.created_at).toLocaleString('ko-KR')}</p>
                </div>
                <div className="text-right">
                  <p className="font-black">₩{o.total.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{o.email || ''}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3 text-sm mb-4">
                <div className="text-gray-300">
                  <p>입금자명: <span className="text-white font-bold">{o.name}</span></p>
                  <p>연락처: {o.phone}</p>
                  <p>주소: {o.address}</p>
                </div>
                <div className="text-gray-300">
                  {o.items.map((it: any, i: number) => (
                    <p key={i}>{it.name} / {it.size} x {it.qty}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={o.status}
                  onChange={(e) => update(o.id, { status: e.target.value })}
                  className="bg-neutral-950 border border-white/15 px-3 py-2 text-sm"
                >
                  {STEPS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>

                <input
                  defaultValue={o.tracking_company || ''}
                  onBlur={(e) => update(o.id, { tracking_company: e.target.value })}
                  placeholder="택배사"
                  className="bg-neutral-950 border border-white/15 px-3 py-2 text-sm w-36"
                />
                <input
                  defaultValue={o.tracking_no || ''}
                  onBlur={(e) => update(o.id, { tracking_no: e.target.value })}
                  placeholder="운송장 번호"
                  className="bg-neutral-950 border border-white/15 px-3 py-2 text-sm w-48"
                />
                <button
                  onClick={() => update(o.id, { status: '입금확인' })}
                  className="btn-blood px-4 py-2 text-xs rounded-sm"
                >
                  입금확인
                </button>
                <button
                  onClick={() => update(o.id, { status: '배송중' })}
                  className="btn-ghost px-4 py-2 text-xs rounded-sm"
                >
                  배송중
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}