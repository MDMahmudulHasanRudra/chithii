// Structured data (schema.org JSON-LD) shared by several pages. Base.astro always adds Organization and
// WebSite; pages pass the rest through `jsonLd`. Everything here must match what the page shows: no ratings,
// reviews or claims the site does not make (Google's structured-data guidelines).
import { site } from './site';
import { plans } from '../data/pricing';
import type { Guide } from '../data/guides';

export const orgId = `${site.url}/#organization`;

/** Chithii as a product, with one offer per plan in taka and dollars (from pricing.json). */
export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${site.url}/#software`,
  name: site.name,
  url: site.url,
  description: site.description,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Customer support and messaging',
  operatingSystem: 'Web, Android, iOS',
  inLanguage: ['en', 'bn'],
  publisher: { '@id': orgId },
  offers: plans
    .filter((p) => p.price !== null)
    .flatMap((p) =>
      (['bdt', 'usd'] as const).map((c) => ({
        '@type': 'Offer',
        name: `${p.name} (monthly)`,
        price: p.price![c].monthly,
        priceCurrency: c.toUpperCase(),
        url: `${site.url}/pricing`,
        category: p.price![c].monthly === 0 ? 'free' : 'subscription',
      })),
    ),
};

export interface Crumb {
  name: string;
  href: string;
}

/** BreadcrumbList for a page below the homepage; `trail` excludes Home. */
export const breadcrumbSchema = (trail: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', href: '/' }, ...trail].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.href === '/' ? `${site.url}/` : new URL(c.href, site.url).href.replace(/\/$/, ''),
  })),
});

/** FAQPage for questions shown on the page (answers may hold links; tags are removed here). */
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
});

/** Article for a guide (src/data/guides.ts). */
export const articleSchema = (g: Guide) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: g.title,
  description: g.description,
  datePublished: g.published,
  dateModified: g.updated,
  inLanguage: 'en',
  mainEntityOfPage: `${site.url}/guides/${g.slug}`,
  author: { '@id': orgId },
  publisher: { '@id': orgId },
});
