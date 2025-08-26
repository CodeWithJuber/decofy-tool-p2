// app/privacy/page.tsx  (REPLACE ENTIRE FILE)
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy — Decofy',
  description:
    'We don’t send your inputs or files to any server. All encode/decode processing happens in your browser.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — Decofy',
    url: 'https://decofy.com/privacy',
    description:
      'Client-side tools with zero server processing of user inputs.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Decofy',
      url: 'https://decofy.com',
    },
  };

  return (
    <article className='prose'>
      <JsonLd data={jsonLd} />
      <h1>Privacy Policy</h1>
      <p>
        <b>Last updated:</b> 26 Aug 2025
      </p>

      <h2>What We Do</h2>
      <p>
        Decofy is a collection of client-side tools. Your input text, files, and
        results are processed entirely in your browser.{' '}
        <b>We do not upload, store, or log your inputs on a server.</b>
      </p>

      <h2>Data We Don’t Collect</h2>
      <ul>
        <li>No account data (there are no accounts).</li>
        <li>No clipboard contents (copy stays on your device).</li>
        <li>No tool inputs or outputs.</li>
        <li>No file contents (file→Base64 runs locally).</li>
      </ul>

      <h2>Limited Analytics</h2>
      <p>
        We may use privacy-friendly analytics (e.g., Plausible) to measure
        anonymous page views and basic events (tool opens, copy/download
        clicks). These analytics do <b>not</b> collect personal data or the
        actual text you process.
      </p>

      <h2>Advertising</h2>
      <p>
        We may display Google AdSense ads. Ad providers can use cookies to
        measure ad performance and prevent fraud. You can manage ad
        personalisation in your Google settings. We keep ads{' '}
        <b>below the primary tool</b>
        area to avoid interfering with usage.
      </p>

      <h2>Local Storage</h2>
      <p>
        We use local storage solely to remember interface preferences (e.g.,
        dark/light theme). You can clear this from your browser at any time.
      </p>

      <h2>Security</h2>
      <p>
        We use HTTPS and a strict Content-Security-Policy where possible. Still,
        avoid pasting highly sensitive secrets into any web tool unless
        necessary.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Reach us at{' '}
        <a href='mailto:zaheerkhan01040@gmail.com'>zaheerkhan01040@gmail.com</a>
        .
      </p>
    </article>
  );
}
