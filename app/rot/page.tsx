// app/rot/page.tsx  (REPLACE ENTIRE FILE WITH THIS SERVER COMPONENT)
import type { Metadata } from 'next';
import { toolMetadata, faqJsonLd, softwareApplicationJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import RotTool from '@/components/tools/RotTool';

export const metadata: Metadata = toolMetadata({
  slug: 'rot',
  title: 'ROT / Caesar Cipher',
  description:
    'Apply ROT13 or any Caesar shift (0–25). Letters shift; other characters pass through.',
  keywords: ['rot13', 'caesar cipher', 'shift cipher'],
});

export default function Page() {
  const faq = faqJsonLd([
    {
      q: 'Is ROT13 encryption?',
      a: 'No. It’s a simple substitution used for light obfuscation only.',
    },
    {
      q: 'Will numbers change?',
      a: 'No. Only A–Z/a–z are shifted; other characters stay the same.',
    },
  ]);
  const software = softwareApplicationJsonLd(
    'ROT / Caesar — Decofy',
    'https://example.com/rot'
  );

  return (
    <div className='space-y-6'>
      <JsonLd data={faq} />
      <JsonLd data={software} />
      <RotTool />
    </div>
  );
}
