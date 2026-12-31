// Homepage questions and answers (v4). Kept in one module so the FAQ section and the FAQPage
// structured data in src/pages/index.astro never drift apart.
import { site } from '../config/site';
import { isFree, money, plans, trialDays } from './pricing';

const starter = plans.find((p) => p.price && !isFree(p))!;
const fromPrice = `${money('bdt', starter.price!.bdt.monthly)} (${money('usd', starter.price!.usd.monthly)})`;

export const faqs = [
  {
    q: 'Which channels does Chithii work with?',
    a: 'WhatsApp (through the official WhatsApp Business Platform), Facebook Messenger, Instagram Direct Messages, Telegram and a chat box for your own website. All of them arrive in one shared inbox.',
  },
  {
    q: 'Does the AI reply without anyone checking?',
    a: 'Only if you set it up that way. AI can draft replies for your team to approve, or answer on its own when it is confident enough. Below your confidence threshold it hands the conversation to a person and explains why. Rate limits, cooldowns and a kill switch apply to every automatic reply.',
  },
  {
    q: 'Which AI model does Chithii use?',
    a: 'The one you choose. Each workspace connects its own provider and model: Anthropic Claude, OpenAI, Google Gemini, OpenRouter, or a self-hosted model through Ollama. Your keys are stored encrypted. <a href="/ai-transparency">Read our AI transparency page</a>.',
  },
  {
    q: 'Does it understand Bangla and Banglish?',
    a: 'Yes. Chithii is built in Dhaka and understands Bangla, English and romanised Bangla (Banglish) such as “3 ta nile discount pabo?” or “Chattogram e delivery koto?”, and can reply in the customer’s language.',
  },
  {
    q: 'What kind of Instagram account do I need?',
    a: 'An Instagram professional account (business or creator) linked to a Facebook Page you manage. Personal accounts cannot be connected.',
  },
  {
    q: 'Can I take payments and book deliveries from a chat?',
    a: 'Yes. Send a bKash or SSLCOMMERZ payment link into your own merchant account, create the order, and book Steadfast, Pathao or RedX delivery, all from the conversation. Shopify and WooCommerce stores stay in sync.',
  },
  {
    q: 'How do I start, and where do I sign in?',
    a: `Create a free account at <a href="${site.signupUrl}">signup.chithii.com</a> with Google or your email: your workspace opens on its own address (for example yourshop.chithii.com), which we also email you. To come back, use <a href="${site.appUrl}">Sign in</a>. It works on desktop and mobile, and can be added to your phone’s home screen.`,
  },
  {
    q: 'How much does Chithii cost?',
    a: `There is a free plan for one person. Paid plans start at ${fromPrice} a month, with AI included and no charge per AI reply, and each can be tried free for ${trialDays} days. <a href="/pricing">See all plans and prices</a>.`,
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
};
