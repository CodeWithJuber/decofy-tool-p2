// app/url-encode-decode/page.tsx  (REPLACE ENTIRE FILE WITH THIS SERVER COMPONENT)
import type { Metadata } from 'next';
import { toolMetadata, faqJsonLd, softwareApplicationJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import UrlTool from '@/components/tools/UrlTool';

export const metadata: Metadata = toolMetadata({
  slug: 'url-encode-decode',
  title: 'URL Encode / Decode',
  description:
    'RFC 3986 compliant percent-encoding and decoding. Encode full URLs or query parameters.',
  keywords: ['url encode', 'percent-encoding', 'decode url', 'rfc3986'],
});

export default function Page() {
  const faq = faqJsonLd([
    {
      q: 'What is URL encoding?',
      a: 'It replaces unsafe ASCII characters with % followed by two hex digits per RFC 3986.',
    },
    {
      q: 'Should I encode the entire URL?',
      a: 'Usually encode components like query parameter values, not the whole URL.',
    },
  ]);
  const software = softwareApplicationJsonLd(
    'URL Encode / Decode — Decofy',
    'https://example.com/url-encode-decode'
  );

  return (
    <div className='space-y-6'>
      <JsonLd data={faq} />
      <JsonLd data={software} />
      <UrlTool />
    </div>
  );
}
