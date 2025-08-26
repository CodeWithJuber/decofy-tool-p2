// app/page.tsx  (REPLACE ENTIRE FILE)
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';

export default function Page() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Decofy',
    url: 'https://example.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://example.com/search?q={query}',
      'query-input': 'required name=query',
    },
  };

  const tools = [
    {
      href: '/base64',
      title: 'Base64 Encoder / Decoder',
      desc: 'Text & file to Base64 and back. URL-safe and wrap options.',
      keywords: 'base64 decoder online',
    },
    {
      href: '/url-encode-decode',
      title: 'URL Encode / Decode',
      desc: 'RFC 3986 compliant percent-encoding.',
      keywords: 'url encoder',
    },
    {
      href: '/hex',
      title: 'Hex ⇄ Text',
      desc: 'UTF-8 aware hex encoder/decoder.',
      keywords: 'hex to text',
    },
    {
      href: '/binary',
      title: 'Binary ⇄ Text',
      desc: 'Encode text to bits or decode 8-bit binary.',
      keywords: 'binary to text',
    },
    {
      href: '/rot',
      title: 'ROT / Caesar',
      desc: 'Shift letters by N positions (ROT13, etc.).',
      keywords: 'rot13',
    },
  ];

  return (
    <div className='space-y-10'>
      <JsonLd data={websiteJsonLd} />

      {/* Hero */}
      <section className='text-center space-y-3'>
        <h1 className='text-3xl md:text-4xl font-bold leading-tight'>
          Fast, Private <span className='text-brand'>Encode/Decode</span> Tools
          — Free & No Uploads
        </h1>
        <p className='opacity-80 max-w-2xl mx-auto'>
          Everything runs in your browser: Base64, URL, Hex/Binary, ROT/Caesar
          (more coming: JWT, AES, QR, Gzip). Zero-tracking UX designed for
          students and developers.
        </p>

        {/* Optional: AdSense (kept below-the-fold per policy). Add your data-ad-client & slot. */}
        {/* <ins className="adsbygoogle block" data-ad-client="ca-pub-XXXX" data-ad-slot="XXXX" data-ad-format="auto" /> */}
      </section>

      {/* Popular tools grid */}
      <nav
        aria-label='Popular tools'
        className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'
      >
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className='card p-4 hover:shadow-md transition-shadow'
            title={t.keywords}
          >
            <h2 className='font-semibold'>{t.title}</h2>
            <p className='opacity-80 text-sm'>{t.desc}</p>
            <span className='mt-3 inline-block text-xs opacity-70'>
              Open tool →
            </span>
          </Link>
        ))}
      </nav>

      {/* How it works / SEO copy */}
      <section className='prose max-w-3xl'>
        <h2>How Decofy Works</h2>
        <p>
          Decofy performs every operation locally using Web APIs (e.g.,{' '}
          <code>TextEncoder</code>,<code>crypto.subtle</code>) and lightweight
          libraries. Your text never leaves the page.
        </p>
        <h3>Encoding vs Encryption</h3>
        <ul>
          <li>
            <b>Encoding</b> (Base64, URL, Hex/Binary) changes representation for
            transport/storage.
          </li>
          <li>
            <b>Encryption</b> (AES — coming soon) protects secrecy with a
            password/key.
          </li>
        </ul>
        <h3>Performance & Accessibility</h3>
        <p>
          Pages are split per tool, ship minimal JavaScript, and respect WCAG
          2.1 AA with keyboard support, focus states, and screen reader labels.
        </p>
      </section>

      {/* Related links / internal navigation */}
      <section aria-label='Explore more'>
        <div className='card p-4'>
          <h2 className='font-semibold mb-2'>You might also need…</h2>
          <ul className='list-disc pl-5 text-sm'>
            <li>
              <Link className='underline' href='/base64'>
                Convert files to Base64
              </Link>{' '}
              for data URLs.
            </li>
            <li>
              <Link className='underline' href='/url-encode-decode'>
                URL-encode
              </Link>{' '}
              query parameters safely.
            </li>
            <li>
              <Link className='underline' href='/hex'>
                Inspect UTF-8 bytes
              </Link>{' '}
              via Hex view.
            </li>
          </ul>
        </div>
      </section>

      {/* Optional: in-article ad slot after content */}
      {/* <ins className="adsbygoogle block" data-ad-client="ca-pub-XXXX" data-ad-slot="YYYY" data-ad-format="fluid" /> */}
    </div>
  );
}
