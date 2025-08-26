// app/layout.tsx (replace file to enhance global SEO)
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
import Link from 'next/link';

export const metadata: Metadata = {
  metadataBase: new URL('https://decofy.com'),
  title: {
    default: 'Decofy — Encode/Decode tools (Fast & Private)',
    template: '%s | Decofy',
  },
  description:
    'All-in-browser Base64, URL, Hex/Binary, JWT viewer, AES, QR, and Gzip tools. No uploads. No tracking.',
  keywords: [
    'base64 decoder',
    'url encoder',
    'hex to text',
    'binary to text',
    'ROT13',
    'Caesar cipher',
    'online tools',
    'encode decode',
  ],
  applicationName: 'Decofy',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Decofy — Encode/Decode tools (Fast & Private)',
    siteName: 'Decofy',
    description:
      'Fast, privacy-first encode/decode tools running entirely in your browser.',
  },
  twitter: {
    card: 'summary',
    title: 'Decofy — Encode/Decode tools (Fast & Private)',
    description:
      'Fast, privacy-first encode/decode tools running entirely in your browser.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  category: 'utilities',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <header className='border-b border-slate-2 00 dark:border-slate-800'>
            <div className='container py-3 flex items-center justify-between gap-3'>
              <Link href='/' className='font-semibold' aria-label='Decofy Home'>
                Decofy
              </Link>
              <nav
                className='flex items-center gap-2 flex-wrap'
                aria-label='Primary'
              >
                <Link href='/base64' className='btn'>
                  Base64
                </Link>
                <Link href='/url-encode-decode' className='btn'>
                  URL
                </Link>
                <Link href='/hex' className='btn'>
                  Hex
                </Link>
                <Link href='/binary' className='btn'>
                  Binary
                </Link>
                <Link href='/rot' className='btn'>
                  ROT/Caesar
                </Link>
                <ThemeToggle />
              </nav>
            </div>
          </header>
          <main className='container py-6'>{children}</main>
          <footer className='border-t border-slate-200 dark:border-slate-800'>
            <div className='container py-6 text-sm opacity-80 flex flex-wrap gap-4'>
              <span>© {new Date().getFullYear()} Decofy</span>
              <Link href='/privacy'>Privacy</Link>
              <Link href='/terms'>Terms</Link>
              <Link href='/sitemap.xml'>Sitemap</Link>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
