// app/binary/page.tsx  (REPLACE ENTIRE FILE WITH THIS SERVER COMPONENT)
import type { Metadata } from 'next';
import { toolMetadata, faqJsonLd, softwareApplicationJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import BinaryTool from '@/components/tools/BinaryTool';

export const metadata: Metadata = toolMetadata({
  slug: 'binary',
  title: 'Binary ⇄ Text',
  description:
    'Encode text to binary or decode 8-bit binary back to text. Works locally in your browser.',
  keywords: ['binary to text', 'text to binary', '8-bit', 'utf-8'],
});

export default function Page() {
  const faq = faqJsonLd([
    {
      q: 'Why must length be divisible by 8?',
      a: 'Each byte is 8 bits; decoding requires complete byte groups.',
    },
    {
      q: 'Can I show groups of 4?',
      a: 'Yes—use Group bits = 4 to improve readability.',
    },
  ]);
  const software = softwareApplicationJsonLd(
    'Binary ⇄ Text — Decofy',
    'https://example.com/binary'
  );

  return (
    <div className='space-y-6'>
      <JsonLd data={faq} />
      <JsonLd data={software} />
      <BinaryTool />
    </div>
  );
}
