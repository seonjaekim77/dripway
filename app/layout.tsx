import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from './components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: '드립웨이 DRIPWAY | 고퀄리티 레플리카 스트릿웨어',
  description:
    '드립웨이(DRIPWAY)는 고퀄리티 레플리카 스트릿웨어 편집숍입니다. 스트릿 패션을 합리적인 가격에 만나보세요.',
  keywords: ['드립웨이', '드립웨', 'DRIPWAY', '레플리카 스트릿웨어', '스트릿웨어 레플리카'],
  openGraph: {
    title: '드립웨이 DRIPWAY | 고퀄리티 레플리카 스트릿웨어',
    description: '고퀄리티 레플리카 스트릿웨어 셀렉션.',
    siteName: '드립웨이 DRIPWAY',
    locale: 'ko_KR',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-black text-white font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}