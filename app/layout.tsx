import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from './components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'DRIPWAY™ | High Quality Replica Streetwear',
  description: '고퀄리티 레플리카 스트릿웨어 셀렉션. Street Culture, Redefined.',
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