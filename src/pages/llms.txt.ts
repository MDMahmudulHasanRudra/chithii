// /llms.txt: a plain-text summary of Chithii for AI assistants and answer engines (ChatGPT, Claude, Perplexity,
// Gemini), following the llms.txt convention (https://llmstxt.org). Built from the same data as the pages, so
// it changes when they do. Keep it factual: nothing here that the site itself does not say.
import type { APIRoute } from 'astro';
import { site, nav } from '../config/site';
import { featureGroups, totalFeatures, totalReports } from '../data/features';
import { integrationGroups } from '../data/integrations';
import { solutions } from '../data/solutions';
import { guides } from '../data/guides';
import { plans, isFree, money, trialDays, rates, pricingFaqs, yearlyDiscount } from '../data/pricing';

const strip = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const abs = (path: string) => new URL(path, site.url).href.replace(/\/$/, '') || site.url;

const planLines = plans.map((p) => {
  if (!p.price) return `- ${p.name}: priced per contract. ${p.tagline}`;
  const price = isFree(p)
    ? 'free, no time limit'
    : `${money('bdt', p.price.bdt.monthly)} (${money('usd', p.price.usd.monthly)}) a month`;
  return `- ${p.name}: ${price}. ${p.limits.seats}, ${p.limits.projects}, ${p.limits.whatsapp}, ${p.limits.storage}. ${p.tagline}`;
});

const body = `# ${site.name}

> ${site.description}

${site.name} (চিঠি, "letter" in Bangla) is customer conversation and support software built in ${site.location} by ${site.founders.join(' and ')}. A business's team and AI answer customers together in one shared inbox, with routing, SLAs, reports, payments and courier booking built in. It understands Bangla, English and Banglish (romanised Bangla). Website: ${site.url}. Sign up: ${site.signupUrl}. Contact: ${site.email.contact}. Support: ${site.email.support}.

## Key facts

- Channels: WhatsApp (official Meta Cloud API), Facebook Messenger, Instagram DM, Telegram and website chat, all in one inbox.
- AI: each workspace chooses its own AI provider and model (Anthropic Claude, OpenAI, Google Gemini, OpenRouter, or a self-hosted model through Ollama). AI can draft replies for approval or answer on its own above a confidence threshold, and hands over to a person otherwise.
- Workspaces: one account can hold several workspaces (one per brand or client), each with its own channels, team, knowledge and settings.
- Commerce in Bangladesh: bKash and SSLCOMMERZ payment links, Steadfast, Pathao and RedX courier booking, Shopify and WooCommerce sync.
- ${totalFeatures}+ features and ${totalReports} support reports.
- Grand launch: ${site.launch.label}.

## Pricing

Prices in Bangladeshi taka and US dollars. Yearly billing saves ${yearlyDiscount}. Paid plans have a ${trialDays}-day free trial. Extra seat ${money('bdt', rates.extraSeat.bdt)} (${money('usd', rates.extraSeat.usd)}) and extra workspace ${money('bdt', rates.extraProject.bdt)} (${money('usd', rates.extraProject.usd)}) a month.

${planLines.join('\n')}

Full details: ${abs('/pricing')}

## Features

${featureGroups.map((g) => `### ${g.eyebrow}\n\n${g.intro}\n\n${g.features.map((f) => `- ${f.title}: ${f.body}`).join('\n')}`).join('\n\n')}

## Integrations

${integrationGroups.map((g) => `- ${g.title}: ${g.items.map((i) => i.name).join(', ')}`).join('\n')}

## Questions

${pricingFaqs.map((f) => `- ${strip(f.q)} ${strip(f.a)}`).join('\n')}

## Solutions

${solutions.map((s) => `- [${s.name}](${abs(`/solutions/${s.slug}`)}): ${s.description}`).join("\n")}

## Guides

${guides.map((g) => `- [${g.title}](${abs(`/guides/${g.slug}`)}): ${g.description}`).join('\n')}

## Pages

${nav.map((n) => `- [${n.label}](${abs(n.href)})`).join('\n')}
- [WhatsApp integration](${abs('/integrations/whatsapp')}): connecting a number through Meta's Cloud API
- [Facebook Messenger integration](${abs('/integrations/facebook')}): permissions and how to connect a Page
- [Instagram DM integration](${abs('/integrations/instagram')}): permissions and how to connect an account

## Trust and legal

- [Security](${abs('/security')})
- [AI transparency](${abs('/ai-transparency')})
- [Privacy Policy](${abs('/privacy')})
- [Terms of Service](${abs('/terms')})
- [Data deletion](${abs('/data-deletion')})
- [Subprocessors](${abs('/subprocessors')})
`;

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
