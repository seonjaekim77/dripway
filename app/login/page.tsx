'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

export default function LoginPage() {
  const { login, signup } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError('올바른 이메일을 입력해 주세요.');
      return;
    }
    if (password.length < 6) {
      setError('비밀번호는 6자 이상이어야 합니다.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('이름을 입력해 주세요.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'signup') {
        await signup(name.trim(), email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
      router.push('/account');
    } catch (err: any) {
      setError(err.message || '인증 실패');
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">DRIPWAY ACCOUNT</p>
        <h1 className="text-4xl font-black italic tracking-tighter mb-4">
          {mode === 'login' ? '로그인' : '회원가입'}
        </h1>

        <p className="text-xs text-[#ff1e1e] mb-8">
          회원가입 시 5,000원 쿠폰 + 결제 금액 1% 포인트 적립
        </p>

        <div className="flex border-b border-white/15 mb-8">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={'flex-1 py-3 text-sm font-semibold transition ' + (mode === 'login' ? 'text-white border-b-2 border-[#e50914]' : 'text-gray-500')}
          >
            로그인
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setError(''); }}
            className={'flex-1 py-3 text-sm font-semibold transition ' + (mode === 'signup' ? 'text-white border-b-2 border-[#e50914]' : 'text-gray-500')}
          >
            회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs text-gray-400 mb-2">이름</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
                placeholder="홍길동"
              />
            </div>
          )}

          <div>
            <label className="block text-xs text-gray-400 mb-2">이메일</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="6자 이상"
            />
          </div>

          {error && <p className="text-sm text-[#ff1e1e]">{error}</p>}

          <button type="submit" disabled={busy} className="btn-blood w-full py-4 rounded-sm mt-2 disabled:opacity-60">
            {busy ? '처리 중...' : mode === 'login' ? '로그인' : '가입하기'}
          </button>
        </form>

        <div className="mt-8 border border-white/10 p-4 text-xs text-gray-400 space-y-1.5">
          <p className="text-white font-bold text-xs mb-2">회원 혜택</p>
          <p>· 가입 즉시 5,000원 쿠폰 발급</p>
          <p>· 결제 금액 1% 포인트 적립</p>
          <p>· 찜한 상품 저장 및 주문 내역 확인</p>
          <p>· 최근 배송지 자동 입력</p>
        </div>

        <p className="text-xs text-gray-500 mt-6 text-center">
          계속 진행하면 <Link href="/terms" className="text-[#ff1e1e]">이용약관</Link>과{' '}
          <Link href="/privacy" className="text-[#ff1e1e]">개인정보처리방침</Link>에 동의하는 것으로 간주합니다.
        </p>
      </div>
    </div>
  );
}