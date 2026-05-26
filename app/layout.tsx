import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Homie · AI Property Assistant',
  description:
    'Homie — AI-powered property matching assistant. Find your perfect home with intelligent, personalized recommendations.',
  keywords: ['부동산', 'AI', '매물', '매칭', '챗봇'],
  authors: [{ name: 'Homie Team' }],
  openGraph: {
    title: 'Homie AI — 스마트 매물 매칭',
    description: '당신의 취향과 라이프스타일을 분석해 최적의 매물을 매칭해 드립니다.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
