// One place for everything that changes between domains or brands.
export const site = {
  name: 'Chithii',
  domain: 'chithii.com',
  url: 'https://chithii.com',
  // Sign in: every customer signs in on their own address; this page finds it (Google, or by email).
  appUrl: 'https://signup.chithii.com/signin',
  // Self sign-up: a free account in a minute (Google, or email + a code).
  signupUrl: 'https://signup.chithii.com',
  tagline: 'Every conversation. Every team. Every channel. One place.',
  description:
    'One inbox for WhatsApp, Messenger, Instagram, Telegram and website chat. Your team and AI reply together in Bangla and English, with SLAs, reports and payments.',
  email: {
    contact: 'contact@chithii.com',
    support: 'support@chithii.com',
    privacy: 'privacy@chithii.com',
  },
  // Our own Chithii website chat, on every page. Its look and behaviour are set in the Chithii app. The key is
  // public (it is in the page); a different host must also be allowed in public/_headers.
  chat: { src: 'https://app.chithii.com/api/webchat/widget.js', key: '2-XpK3A3M4-le2UmSp8xK0suBYkpvGLq' },
  // Grand launch: 1 January 2027, 00:00 in Dhaka (UTC+6). Before it the homepage counts down; from it on,
  // the banner and popup say Chithii is open (public/js/launch.js).
  launch: { at: '2026-12-31T18:00:00Z', label: '1 January 2027' },
  // Initials only for now: the founders don't want their names public yet. Put the full names back here and every
  // page, the About cards and the structured data (which skips initials) show them again.
  founders: ['R', 'S'],
  location: 'Dhaka, Bangladesh',
  // Legal pages: effective date of the original policies and date of this revision.
  legal: { effective: '27 October 2026', updated: '20 December 2026' },
} as const;

export const nav = [
  { href: '/features', label: 'Features' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/integrations', label: 'Integrations' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const footerNav = [
  {
    title: 'Solutions',
    links: [
      { href: '/solutions/whatsapp-customer-support', label: 'WhatsApp support' },
      { href: '/solutions/shared-inbox', label: 'Shared inbox' },
      { href: '/solutions/bangla-ai-chatbot', label: 'Bangla AI support' },
      { href: '/solutions/conversational-commerce', label: 'Selling in the chat' },
      { href: '/solutions/customer-support-software-bangladesh', label: 'For Bangladesh' },
    ],
  },
  {
    title: 'Product',
    links: [
      { href: '/features', label: 'All features' },
      { href: '/features#ai', label: 'AI and automation' },
      { href: '/features#reports', label: 'Reports' },
      { href: '/features#commerce', label: 'Commerce' },
      { href: '/integrations', label: 'Integrations' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/guides', label: 'Guides' },
    ],
  },
  {
    title: 'Channels',
    links: [
      { href: '/integrations/whatsapp', label: 'WhatsApp' },
      { href: '/integrations/facebook', label: 'Facebook Messenger' },
      { href: '/integrations/instagram', label: 'Instagram DM' },
      { href: '/integrations#telegram', label: 'Telegram' },
      { href: '/integrations#website-chat', label: 'Website chat' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { href: '/security', label: 'Security' },
      { href: '/subprocessors', label: 'Subprocessors' },
      { href: '/ai-transparency', label: 'AI transparency' },
      { href: '/about', label: 'About us' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/data-deletion', label: 'Data deletion' },
      { href: '/cookies', label: 'Cookies' },
    ],
  },
];

/**
 * The address a visitor sees: /pricing, not /pricing.html. With `build.format: 'file'` Astro gives the name of the
 * file it writes, and the Worker moves those addresses away (`cleanPath` in worker/index.js).
 */
export const pagePath = (url: URL) => url.pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';
