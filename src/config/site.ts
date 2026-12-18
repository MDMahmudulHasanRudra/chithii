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
  // Grand launch: 1 January 2027, 00:00 in Dhaka (UTC+6). Before it the homepage counts down; from it on,
  // the banner and popup say Chithii is open (public/js/launch.js).
  launch: { at: '2026-12-31T18:00:00Z', label: '1 January 2027' },
  founders: ['MD Mahmudul Hasan Rudra', 'Sifat A Rabbi'],
  location: 'Dhaka, Bangladesh',
  // Legal pages: effective date of the original policies and date of this revision.
  legal: { effective: '27 October 2026', updated: '17 November 2026' },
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
