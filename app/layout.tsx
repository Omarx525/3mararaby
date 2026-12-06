import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { Cairo } from 'next/font/google';
const cairo = Cairo({ subsets: ['arabic', 'latin'], display: 'swap', variable: '--font-cairo' });
import { LangProvider } from '@/lib/i18n';
import { AuthProvider } from '@/lib/auth';
import Header from '@/components/Header';
import Tracker from '@/components/Tracker';
import PWA from '@/components/PWA';

export const metadata: Metadata = {
  title: '3mararaby: دورات برمجة بالعربي',
  description: 'Free programming courses in Arabic with exercises, quizzes and verifiable certificates.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: '3mararaby', statusBarStyle: 'default' },
};

export const viewport: Viewport = { themeColor: '#1d4ed8', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.variable}>
        <LangProvider>
          <AuthProvider>
            <Tracker />
            <PWA />
            <Header />
            <main className="page">{children}</main>
            <footer className="site-footer"><div className="footer-in"><strong className="foot-brand"><span className="logo">3</span>3mararaby</strong><span>مجاني. الدروس مسودة وبتتطور · Free. Lessons are drafts and keep improving.</span><Link href="/privacy">سياسة الخصوصية · Privacy</Link><Link href="/download">تطبيق الأندرويد · Android app</Link></div></footer>
          </AuthProvider>
        </LangProvider>
      </body>
    </html>
  );
}
