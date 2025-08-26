// app/terms/page.tsx  (REPLACE ENTIRE FILE)
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use — Decofy',
  description:
    'Free client-side tools provided as-is with no warranties. Use at your own risk and comply with applicable laws.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms of Use — Decofy',
    url: 'https://example.com/terms',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Decofy',
      url: 'https://example.com',
    },
  };

  return (
    <article className='prose'>
      <JsonLd data={jsonLd} />
      <h1>Terms of Use</h1>
      <p>
        <b>Last updated:</b> 26 Aug 2025
      </p>

      <h2>Acceptance of Terms</h2>
      <p>
        By using Decofy (“Service”), you agree to these Terms. If you do not
        agree, do not use the Service.
      </p>

      <h2>Nature of the Service</h2>
      <p>
        Decofy provides free, client-side utilities (e.g., Base64, URL,
        Hex/Binary). Processing occurs in your browser without sending your
        inputs to a server.
      </p>

      <h2>Disclaimer</h2>
      <p>
        The Service is provided <b>“as is”</b> without warranties of any kind,
        express or implied, including but not limited to fitness for a
        particular purpose and non-infringement. We do not guarantee accuracy,
        availability, or that the Service will be error-free.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, Decofy and its contributors
        shall not be liable for any indirect, incidental, special,
        consequential, or punitive damages, or any loss of data, profits, or
        revenue arising from your use of the Service.
      </p>

      <h2>Acceptable Use</h2>
      <ul>
        <li>
          Do not use the Service for illegal activity or to process illegal
          content.
        </li>
        <li>Do not attempt to disrupt or misuse the Service or ads.</li>
        <li>Respect third-party rights and applicable laws.</li>
      </ul>

      <h2>Ads and Third-Party Services</h2>
      <p>
        We may show ads (e.g., Google AdSense). Third-party providers may use
        cookies per their own policies. See our{' '}
        <Link href='/privacy'>Privacy Policy</Link> for details.
      </p>

      <h2>Changes</h2>
      <p>
        We may modify these Terms at any time by updating this page. Continued
        use after changes constitutes acceptance.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms are governed by applicable laws of your jurisdiction,
        without regard to conflict of law principles.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about these Terms, email{' '}
        <a href='mailto:zaheerkhan01040@gmail.com'>zaheerkhan01040@gmail.com</a>
        .
      </p>
    </article>
  );
}
