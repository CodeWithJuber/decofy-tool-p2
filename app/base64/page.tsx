// app/base64/page.tsx  (REPLACE ENTIRE FILE WITH THIS SERVER COMPONENT)
import type { Metadata } from 'next';
import { toolMetadata, faqJsonLd, softwareApplicationJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Base64Tool from '@/components/tools/Base64Tool';

export const metadata: Metadata = toolMetadata({
  slug: 'base64',
  title: 'Base64 Decoder / Encoder',
  description:
    'Free online Base64 encoder/decoder for text and files. Works entirely in your browser.',
  keywords: ['base64 decoder', 'base64 encode', 'data url', 'url-safe base64'],
});

export default function Page() {
  const faq = faqJsonLd([
    {
      q: 'Is my data uploaded?',
      a: 'No. All processing happens locally in your browser.',
    },
    {
      q: 'What is URL-safe Base64?',
      a: 'It replaces + and / with - and _ and removes padding = for URLs/filenames.',
    },
  ]);
  const software = softwareApplicationJsonLd(
    'Base64 Decoder / Encoder — Decofy',
    'https://example.com/base64'
  );

  return (
    <div className='space-y-6'>
      <JsonLd data={faq} />
      <JsonLd data={software} />
      <Base64Tool />
    </div>
  );
}
