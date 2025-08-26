// lib/seo.ts (new)
// Helpers to generate consistent Metadata and JSON-LD for tool pages
import type { Metadata } from 'next';

type ToolSEO = {
  slug: string;
  title: string;
  description: string;
  keywords?: string[];
};

export function toolMetadata({
  slug,
  title,
  description,
  keywords = [],
}: ToolSEO): Metadata {
  const url = `/${slug}`;
  const fullTitle = `${title} — Free Online (Fast, Private)`;
  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: fullTitle,
      siteName: 'Decofy',
      description,
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
    },
  };
}

export function faqJsonLd(qa: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function softwareApplicationJsonLd(
  toolName: string,
  url: string,
  category = 'DeveloperApplication'
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: toolName,
    applicationCategory: category,
    operatingSystem: 'Any',
    url: url,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    privacyPolicy: '/privacy',
  };
}
