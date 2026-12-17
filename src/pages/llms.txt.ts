// /llms.txt: a plain-text summary of Chithii for AI assistants and other tools that read the site
// (https://llmstxt.org). Built from the same config and pricing data as the pages, so a price changed in
// the admin portal changes here too on the next build.
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { isFree, money, plans, trialDays, yearlyDiscount } from '../data/pricing';
import { landings } from '../data/landing';
import { posts } from '../data/blog';

const page = (path: string) => new URL(path, site.url).href;

export const GET: APIRoute = () => {
  const planLines = plans
    .filter((p) => p.price)
    .map((p) =>
      isFree(p)
        ? `- ${p.name}: free, no time limit`
        : `- ${p.name}: ${money('bdt', p.price!.bdt.monthly)} a month in Bangladesh, ${money('usd', p.price!.usd.monthly)} a month elsewhere`,
    );
  const postLines = posts.map((p) => `- ${p.title} (${p.lang === 'bn' ? 'Bangla' : 'English'}): ${page(`/blog/${p.slug}`)}`);
  const useLines = landings.map((l) => `- ${l.nav.en}: ${page(`/${l.slug}`)} (Bangla: ${page(`/bn/${l.slug}`)})`);

  const body = `# ${site.name}

> ${site.name} is a shared inbox for customer conversations. WhatsApp, Facebook Messenger, Instagram Direct Messages, Telegram and website chat arrive in one place, where a business's team and AI reply together. Built in ${site.location}. Opens on ${site.launch.label}.

## What it does
- One shared inbox for WhatsApp (official WhatsApp Business Platform), Messenger, Instagram, Telegram and website chat
- AI replies from the business's own knowledge, in Bangla, English and Banglish, handing over to a person when it is not confident
- Routing, SLAs, shifts and support reports
- Orders, bKash and SSLCOMMERZ payment links, and courier booking with Steadfast, Pathao and RedX

## Pricing
${planLines.join('\n')}
- Paid plans can be tried free for ${trialDays} days. Yearly billing saves ${yearlyDiscount}.

## Contact
${site.email.contact}

## Key pages
- Features: ${page('/features')}
- Integrations: ${page('/integrations')}
- Pricing: ${page('/pricing')}
- WhatsApp integration: ${page('/integrations/whatsapp')}
- About: ${page('/about')}
- AI transparency: ${page('/ai-transparency')}

## Use cases
${useLines.join('\n')}

## In Bangla
- Home: ${page('/bn')}
- Features: ${page('/bn/features')}
- Pricing: ${page('/bn/pricing')}

## Blog
- All posts: ${page('/blog')}
${postLines.join('\n')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
