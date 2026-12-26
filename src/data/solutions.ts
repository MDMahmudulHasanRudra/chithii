// Search-intent landing pages (/solutions/*), from the SEO roadmap (docs/seo-audit-90-day-roadmap.md, P1):
// one page per thing people search for, each with its own title, description, H1, proof, FAQs and one CTA.
// Every claim here comes from src/data/features.ts or the pricing data, which describe what ships in the app.
// Never mention WhatsApp Legacy/QR linking, broadcast or group admin tools (see CLAUDE.md).

export interface SolutionPoint {
  title: string;
  body: string;
  icon: string;
}

export interface Solution {
  slug: string;
  /** Short name for cards, footer and breadcrumbs. */
  name: string;
  /** <title>, ≤ 60 characters. */
  metaTitle: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  icon: string;
  /** "Sound familiar?": the problems this page answers. */
  problems: string[];
  points: SolutionPoint[];
  /** Where to read more on the site. */
  related: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const solutions: Solution[] = [
  {
    slug: 'whatsapp-customer-support',
    name: 'WhatsApp customer support',
    metaTitle: 'WhatsApp customer support software for teams | Chithii',
    description:
      'Answer WhatsApp customers as a team: a shared inbox on the official WhatsApp Business Platform, with assignment, SLAs, AI replies and reports.',
    eyebrow: 'WhatsApp customer support',
    h1: 'WhatsApp customer support your whole team can share.',
    intro:
      'Connect your business number through Meta’s official Cloud API and answer every WhatsApp customer from one shared inbox. Each chat has an owner, a due time and its full history, and AI handles the routine questions.',
    icon: 'whatsapp',
    problems: [
      'One phone, one person, and customers waiting when they are busy.',
      'No way to see who replied, or who is still waiting for an answer.',
      'The same questions answered by hand, all day.',
    ],
    points: [
      {
        title: 'Official WhatsApp Business Platform',
        body: 'Connect through Meta’s Cloud API: no phone to keep online and no QR code, with delivery receipts and approved templates after the 24-hour window.',
        icon: 'whatsapp',
      },
      {
        title: 'One inbox, many agents',
        body: 'Everyone answers as the business from their own seat. Status, notes, tags and priority keep the team in step, and nothing is answered twice.',
        icon: 'users',
      },
      {
        title: 'Routing and SLAs',
        body: 'New chats go to one person automatically. Unanswered waits get a due time, overdue ones alert a manager, and still-unanswered ones escalate.',
        icon: 'route',
      },
      {
        title: 'AI for the routine questions',
        body: 'AI replies from your own knowledge in Bangla, English or Banglish, and hands the chat to a person with the reason when it is not sure.',
        icon: 'sparkles',
      },
      {
        title: 'Reports on real response times',
        body: 'Human Response SLA, Missed Support and Executive Support Health show how fast people, not bots, answer your customers.',
        icon: 'chart',
      },
      {
        title: 'Every reply recorded',
        body: 'See which team member sent which message, from which account and when.',
        icon: 'history',
      },
    ],
    related: [
      { href: '/integrations/whatsapp', label: 'How the WhatsApp integration works' },
      { href: '/features#team', label: 'Routing, SLAs and escalations' },
      { href: '/pricing', label: 'Plans with WhatsApp numbers' },
      { href: '/guides/whatsapp-business-app-or-platform', label: 'Guide: WhatsApp Business app or Platform?' },
    ],
    faqs: [
      {
        q: 'Do I need the WhatsApp Business API?',
        a: 'Chithii connects through Meta’s official WhatsApp Cloud API. You need a Meta Business account and a number that is not already registered on another WhatsApp app; you can create the WhatsApp Business Account while connecting. <a href="/integrations/whatsapp">See what you need</a>.',
      },
      {
        q: 'Can several people answer the same WhatsApp number?',
        a: 'Yes. That is what the shared inbox is for: every agent works from their own seat, conversations are assigned to one person, and you can see who sent every reply.',
      },
      {
        q: 'What happens after 24 hours without a customer message?',
        a: 'WhatsApp only allows approved message templates outside the 24-hour customer service window. Chithii sends your approved templates when you need to reach a customer again.',
      },
      {
        q: 'How many WhatsApp numbers can I connect?',
        a: 'It depends on the plan: Starter includes one number, Growth three and Enterprise ten. <a href="/pricing">Compare plans</a>.',
      },
    ],
  },
  {
    slug: 'shared-inbox',
    name: 'Shared inbox for every channel',
    metaTitle: 'Shared inbox for WhatsApp, Messenger and Instagram | Chithii',
    description:
      'One shared team inbox for WhatsApp, Facebook Messenger, Instagram DM, Telegram and website chat, with assignment, notes, status and full history.',
    eyebrow: 'Omnichannel shared inbox',
    h1: 'One shared inbox for WhatsApp, Messenger, Instagram and more.',
    intro:
      'Stop switching between apps. Every customer message from WhatsApp, Facebook Messenger, Instagram, Telegram and your website chat arrives in one list your whole team works from, with the conversation’s full history.',
    icon: 'inbox',
    problems: [
      'Messages spread across phones, Pages and apps, and some never get an answer.',
      'Two people answer the same customer while another waits.',
      'No history when a customer writes on a different channel.',
    ],
    points: [
      {
        title: 'Five channels, one list',
        body: 'WhatsApp, Messenger, Instagram DM, Telegram and website chat side by side. Filter by channel, status, person or team.',
        icon: 'inbox',
      },
      {
        title: 'Status and snooze',
        body: 'Open, Pending, Snoozed and Resolved on every conversation. Snooze reopens on its own, and a new message reopens a resolved chat.',
        icon: 'clock',
      },
      {
        title: 'Notes, tags and priority',
        body: 'Private notes with @mentions, tags, priority and team assignment in a side panel. Notes are never sent to the customer.',
        icon: 'note',
      },
      {
        title: 'One record per customer',
        body: 'A client database across every channel, with channel references, tags and notes, so the next agent sees the whole story.',
        icon: 'id',
      },
      {
        title: 'Automatic assignment',
        body: 'Round robin or least busy, respecting permissions, the roster, leave and a limit of open conversations per person.',
        icon: 'route',
      },
      {
        title: 'On desktop and phone',
        body: 'Works in any modern browser and can be added to your phone’s home screen, so the team can answer on the move.',
        icon: 'phone',
      },
    ],
    related: [
      { href: '/features#inbox', label: 'Everything in the inbox' },
      { href: '/integrations', label: 'All channels and integrations' },
      { href: '/integrations/instagram', label: 'Instagram DM integration' },
      { href: '/guides/first-response-time', label: 'Guide: how to measure first response time' },
    ],
    faqs: [
      {
        q: 'Which channels can I connect?',
        a: 'WhatsApp (official Cloud API), Facebook Messenger, Instagram direct messages, Telegram and a chat box on your own website.',
      },
      {
        q: 'What Instagram account do I need?',
        a: 'An Instagram professional account (business or creator) linked to a Facebook Page you manage. Personal accounts cannot be connected.',
      },
      {
        q: 'Can I start with one channel and add more later?',
        a: 'Yes. Connect the channels you use today and add others whenever you like; every new channel lands in the same inbox.',
      },
    ],
  },
  {
    slug: 'bangla-ai-chatbot',
    name: 'Bangla AI customer support',
    metaTitle: 'Bangla AI chatbot for customer support | Chithii',
    description:
      'AI that answers customers in Bangla, English and Banglish from your own knowledge, and hands over to a person with the reason when it is not sure.',
    eyebrow: 'Bangla AI customer support',
    h1: 'AI customer support that understands Bangla and Banglish.',
    intro:
      'Your customers write “bill kivabe generate korbo?” as often as proper Bangla or English. Chithii’s AI understands all three, answers from the knowledge you give it, and passes the conversation to a person when it is not confident.',
    icon: 'language',
    problems: [
      'Chatbots that only understand English, or only exact keywords.',
      'Bots that guess, and give customers wrong answers.',
      'No way to see what the bot said, or why it handed over.',
    ],
    points: [
      {
        title: 'Bangla, English and Banglish',
        body: 'Understands romanised Bangla as written in real chats, and replies in the customer’s language.',
        icon: 'language',
      },
      {
        title: 'Answers from your knowledge',
        body: 'Add answers, policies and product details by hand or by import. AI answers from that verified knowledge, in your team’s tone.',
        icon: 'book',
      },
      {
        title: 'Knows when to stop',
        body: 'Every AI reply carries a confidence score. Below your threshold it hands the conversation to a person and shows them why.',
        icon: 'shield',
      },
      {
        title: 'Draft or automatic',
        body: 'Let AI draft replies for your team to approve, or answer on its own, per workspace. Every AI reply is recorded.',
        icon: 'wand',
      },
      {
        title: 'Your AI provider and model',
        body: 'Anthropic Claude, OpenAI, Google Gemini, OpenRouter or a self-hosted model through Ollama. Your keys are stored encrypted.',
        icon: 'cpu',
      },
      {
        title: 'Menu bots and mood detection',
        body: 'Numbered menus for common questions, and alerts when a customer is upset, with AI replies paused for that chat.',
        icon: 'smile',
      },
    ],
    related: [
      { href: '/features#ai', label: 'AI and automation features' },
      { href: '/ai-transparency', label: 'How AI works in Chithii' },
      { href: '/integrations#ai', label: 'Supported AI providers' },
      { href: '/guides/bangla-ai-chatbot-checklist', label: 'Guide: checklist for a Bangla AI chatbot' },
    ],
    faqs: [
      {
        q: 'Does the AI reply without anyone checking?',
        a: 'Only if you set it up that way. AI can draft replies for your team to approve, or answer on its own above your confidence threshold. Rate limits, cooldowns and a kill switch apply to every automatic reply.',
      },
      {
        q: 'Which AI model does it use?',
        a: 'The one you choose. Each workspace connects its own provider and model: Anthropic Claude, OpenAI, Google Gemini, OpenRouter, or a self-hosted model through Ollama. <a href="/ai-transparency">Read our AI transparency page</a>.',
      },
      {
        q: 'Is there a charge per AI reply?',
        a: 'No, and AI replies are not capped on any plan. You connect your own AI provider and pay it directly for what you use. <a href="/pricing">See plans</a>.',
      },
    ],
  },
  {
    slug: 'customer-support-software-bangladesh',
    name: 'Customer support software for Bangladesh',
    metaTitle: 'Customer support software for Bangladesh | Chithii',
    description:
      'Customer support software built in Dhaka: WhatsApp, Messenger and Instagram in one inbox, Bangla AI, bKash payment links and Pathao or Steadfast delivery.',
    eyebrow: 'Built in Dhaka',
    h1: 'Customer support software made for Bangladeshi businesses.',
    intro:
      'Chithii is built in Dhaka for the way businesses here actually talk to customers: on WhatsApp and Facebook, in Bangla and Banglish, with bKash payments and courier delivery in the same conversation. Prices are in taka.',
    icon: 'pin',
    problems: [
      'International tools that don’t understand Bangla or local payments.',
      'Pricing in dollars per agent, per AI reply or per message.',
      'Orders, payments and delivery handled in separate apps.',
    ],
    points: [
      {
        title: 'Where your customers are',
        body: 'WhatsApp, Facebook Messenger, Instagram, Telegram and website chat in one shared inbox.',
        icon: 'inbox',
      },
      {
        title: 'Bangla and Banglish AI',
        body: 'AI that reads and answers Bangla, English and romanised Bangla, from your own knowledge.',
        icon: 'language',
      },
      {
        title: 'bKash and SSLCOMMERZ',
        body: 'Send a payment link in any chat, straight into your own merchant account. A paid link settles the invoice.',
        icon: 'card',
      },
      {
        title: 'Steadfast, Pathao and RedX',
        body: 'Book and track deliveries from the order, without leaving the conversation.',
        icon: 'truck',
      },
      {
        title: 'Priced in taka',
        body: 'A free plan for one person, paid plans priced in taka, and no charge per AI reply.',
        icon: 'tick',
      },
      {
        title: 'Built and run in Dhaka',
        body: 'Chithii is built and run by its founders in Dhaka. Email support@chithii.com, or book a demo with the team.',
        icon: 'users',
      },
    ],
    related: [
      { href: '/pricing', label: 'Plans and prices in taka' },
      { href: '/integrations#commerce', label: 'Payments and couriers' },
      { href: '/about', label: 'About the founders' },
    ],
    faqs: [
      {
        q: 'Can I pay in taka?',
        a: 'Yes. Prices are shown in Bangladeshi taka, and in US dollars or your own currency outside Bangladesh. <a href="/pricing">See plans</a>.',
      },
      {
        q: 'Does it work for f-commerce sellers?',
        a: 'Yes. Answer Facebook, Instagram and WhatsApp messages in one inbox, create the order, send a bKash or SSLCOMMERZ payment link and book the courier from the same conversation.',
      },
      {
        q: 'Is there a free plan?',
        a: 'Yes, for one person on website chat and a Facebook Page, with no time limit. Paid plans can be tried free for 14 days.',
      },
    ],
  },
  {
    slug: 'conversational-commerce',
    name: 'Selling in the chat',
    metaTitle: 'Conversational commerce: sell, get paid, deliver | Chithii',
    description:
      'Take orders in WhatsApp, Messenger and Instagram chats, send bKash or SSLCOMMERZ payment links and book Steadfast, Pathao or RedX delivery in one place.',
    eyebrow: 'Conversational commerce',
    h1: 'From “is this in stock?” to delivered, in one conversation.',
    intro:
      'Customers ask, order and pay in the chat. Chithii keeps your products, stock and orders next to the conversation, sends the payment link and books the courier, so nothing is copied between apps.',
    icon: 'bag',
    problems: [
      'Copying order details from chats into spreadsheets.',
      'Chasing payment screenshots and checking them by hand.',
      'Booking couriers in another app, then pasting the tracking number back.',
    ],
    points: [
      {
        title: 'Products and stock in the chat',
        body: 'Products, categories, variants, SKUs, prices and stock, ready to answer “is this available?”.',
        icon: 'store',
      },
      {
        title: 'Orders from the conversation',
        body: 'Draft, confirm and track orders with totals, payment state, cancellations and returns.',
        icon: 'bag',
      },
      {
        title: 'Payment links',
        body: 'bKash and SSLCOMMERZ links straight into your own merchant account. A paid link settles the invoice.',
        icon: 'card',
      },
      {
        title: 'Courier booking and tracking',
        body: 'Steadfast, Pathao Courier and RedX, booked and tracked from the order.',
        icon: 'truck',
      },
      {
        title: 'Shopify and WooCommerce',
        body: 'Import products, stock and orders, keep them updated by webhook, and send approved orders back to your store.',
        icon: 'plug',
      },
      {
        title: 'Leads and pipeline',
        body: 'Leads, stages and follow-ups, converted to clients and orders in one step.',
        icon: 'funnel',
      },
    ],
    related: [
      { href: '/features#commerce', label: 'Customers and commerce features' },
      { href: '/integrations#commerce', label: 'Stores, payments and couriers' },
      { href: '/pricing', label: 'Plans with commerce' },
    ],
    faqs: [
      {
        q: 'Does the money go through Chithii?',
        a: 'No. Payment links pay straight into your own bKash or SSLCOMMERZ merchant account.',
      },
      {
        q: 'Which couriers are supported?',
        a: 'Steadfast, Pathao Courier and RedX: book and track deliveries from the order.',
      },
      {
        q: 'I already sell on Shopify or WooCommerce. Does it connect?',
        a: 'Yes. Chithii imports products, stock and orders, keeps them updated by webhook and sends approved orders back to your store.',
      },
    ],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
