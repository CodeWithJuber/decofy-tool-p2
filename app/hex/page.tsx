// app/hex/page.tsx  (REPLACE ENTIRE FILE WITH THIS SERVER COMPONENT)
import type { Metadata } from 'next';
import { toolMetadata, faqJsonLd, softwareApplicationJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import HexTool from '@/components/tools/HexTool';

export const metadata: Metadata = toolMetadata({
  slug: 'hex',
  title: 'Hex ⇄ Text',
  description:
    'Convert between UTF-8 text and hexadecimal bytes online. Fast, accurate, private.',
  keywords: ['hex to text', 'text to hex', 'utf-8', 'bytes to hex'],
});

export default function Page() {
  const faq = faqJsonLd([
    {
      q: 'Why do I see spaces?',
      a: 'Grouping improves readability (e.g., 2 = byte). Set group to None to remove spaces.',
    },
    {
      q: 'What about 0x prefixes?',
      a: 'Enable the 0x option to display prefixed groups often used in code.',
    },
  ]);
  const software = softwareApplicationJsonLd(
    'Hex ⇄ Text — Decofy',
    'https://example.com/hex'
  );

  return (
    <div className='space-y-6'>
      <JsonLd data={faq} />
      <JsonLd data={software} />
      <HexTool />
    </div>
  );
}
