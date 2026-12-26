// Practical guides (/guides/*), from the SEO roadmap (docs/seo-audit-90-day-roadmap.md, content engine).
// One page per question people search for. A guide helps on its own; Chithii comes up only where it fits, and
// every claim about it comes from features.ts. Facts about Meta link to Meta's own page, because they change.

export interface Guide {
  slug: string;
  /** H1 and card title. */
  title: string;
  /** <title>, ≤ 60 characters. */
  metaTitle: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  icon: string;
  /** Cover artwork on its card. */
  art: string;
  /** ISO dates, sent as Article dates; `updated` is shown on the page. */
  published: string;
  updated: string;
}

export const guides: Guide[] = [
  {
    slug: 'whatsapp-business-app-or-platform',
    title: 'WhatsApp Business app or Platform: which does your team need?',
    metaTitle: 'WhatsApp Business app vs Platform (API) | Chithii',
    description:
      'The WhatsApp Business app and the WhatsApp Business Platform compared: people, costs, templates, automation, and when a growing team should move.',
    icon: 'whatsapp',
    art: 'cover-whatsapp',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
  {
    slug: 'bangla-ai-chatbot-checklist',
    title: 'Bangla AI chatbot: a checklist before you switch it on',
    metaTitle: 'Bangla AI chatbot checklist for businesses | Chithii',
    description:
      'How to prepare an AI chatbot for customers who write in Bangla and Banglish: what to teach it, what it must never answer, and how to test it first.',
    icon: 'sparkles',
    art: 'art-ai',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
  {
    slug: 'first-response-time',
    title: 'First response time: how to measure it in chat',
    metaTitle: 'How to measure first response time in chat | Chithii',
    description:
      'What first response time means on WhatsApp and Messenger, a worked example, why bot replies and averages mislead, and how to set a target you can keep.',
    icon: 'timer',
    art: 'art-reports',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
];

export const guide = (slug: string) => {
  const found = guides.find((g) => g.slug === slug);
  if (!found) throw new Error(`No guide called ${slug}`);
  return found;
};
