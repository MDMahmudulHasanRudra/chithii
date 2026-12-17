// Landing pages for what businesses in Bangladesh search for, in English (/slug) and Bangla (/bn/slug).
// Every claim here comes from features.ts, integrations.ts or pricing.json: what the app does today.
// Prices are not written here; the pages read them from pricing.json so the admin portal stays the one source.

export interface LandingCopy {
  /** Browser tab and search result title (the layout adds "| Chithii"). */
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: { title: string; body: string; points: string[] }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export interface Landing {
  slug: string;
  /** Short name for menus and link lists. */
  nav: { en: string; bn: string };
  /** Icon from Icon.astro for the hero badge. */
  icon: string;
  /** Internal pages this one points readers to. */
  related: string[];
  en: LandingCopy;
  bn: LandingCopy;
}

export const landings: Landing[] = [
  {
    slug: 'facebook-page-auto-reply',
    nav: { en: 'Facebook Page auto reply', bn: 'ফেসবুক পেজ অটো রিপ্লাই' },
    icon: 'zap',
    related: ['/integrations/facebook', '/features#ai', '/pricing'],
    en: {
      metaTitle: 'Facebook Page auto reply in Bangla, English and Banglish',
      description:
        'Answer Facebook Page messages automatically with AI that knows your products and prices, and hands over to your team when it is not sure. Free plan available.',
      eyebrow: 'Facebook Messenger · Auto reply',
      h1: 'Auto reply to your Facebook Page messages, without sounding like a robot.',
      lead: 'Chithii answers Messenger questions from the knowledge you give it, in Bangla, English or Banglish. When it is not sure, it passes the chat to a person on your team with the reason.',
      sections: [
        {
          title: 'Instant answers to the questions you get every day',
          body: 'Price, delivery charge, size, stock, payment: most Page messages ask the same things. Add the answers once and Chithii replies in seconds, day and night.',
          points: [
            'Automation rules reply the moment a keyword or intent matches',
            'AI answers from your knowledge base when no rule matches',
            'Menu bots let customers pick a number for common questions',
          ],
        },
        {
          title: 'AI that knows when to stop',
          body: 'Every AI reply has a confidence score. Below the level you set, Chithii does not guess: it hands the conversation to your team and shows why.',
          points: [
            'Draft-only or automatic, your choice per project',
            'Mood detection pauses AI when a customer is upset',
            'Rate limits, cooldowns and a kill switch on every automatic reply',
          ],
        },
        {
          title: 'Your whole team in one inbox',
          body: 'Messenger sits next to WhatsApp, Instagram, Telegram and website chat. Everyone sees the full history, so no customer is answered twice or missed.',
          points: ['Notes, tags, priority and snooze', 'Automatic routing to the right person', 'See who sent every reply'],
        },
        {
          title: 'From message to order',
          body: 'Create the order in the chat, send a bKash or SSLCOMMERZ payment link, and book Steadfast, Pathao or RedX delivery without leaving the conversation.',
          points: ['Product catalogue with stock', 'Payment links into your own merchant account', 'Courier booking and tracking'],
        },
      ],
      faqs: [
        {
          q: 'Is Facebook Page auto reply free on Chithii?',
          a: 'Yes. The Free plan includes Facebook Messenger, website chat, automation rules and AI replies, for one person with no time limit. You connect your own AI provider and pay it directly for what you use.',
        },
        {
          q: 'Can it reply in Bangla?',
          a: 'Yes. Chithii understands Bangla, English and Banglish such as “dam koto?” and can reply in the customer’s language.',
        },
        {
          q: 'Will the AI say something wrong to my customer?',
          a: 'It answers only from the knowledge you add, and below your confidence threshold it hands the chat to a person instead of guessing. You can also keep AI on draft-only, so a person approves every reply.',
        },
        {
          q: 'How do I connect my Facebook Page?',
          a: 'Sign in to Chithii, open Settings, Messaging channels, choose Facebook Messenger and log in to Meta to pick your Pages. <a href="/integrations/facebook">Step-by-step guide</a>.',
        },
      ],
      ctaTitle: 'Let your Page answer while you sleep',
      ctaBody: 'Start free with Facebook Messenger, or book a demo and we will set it up with your own questions and answers.',
    },
    bn: {
      metaTitle: 'ফেসবুক পেজ অটো রিপ্লাই, বাংলায়',
      description:
        'ফেসবুক পেজের মেসেজের উত্তর দিন স্বয়ংক্রিয়ভাবে, AI দিয়ে যে আপনার পণ্য আর দাম জানে, আর নিশ্চিত না হলে আপনার টিমের কাছে দেয়। বিনামূল্যের প্ল্যান আছে।',
      eyebrow: 'Facebook Messenger · অটো রিপ্লাই',
      h1: 'ফেসবুক পেজের মেসেজে অটো রিপ্লাই, রোবটের মতো না শুনিয়ে।',
      lead: 'আপনি যে তথ্য দেবেন, Chithii সেখান থেকে Messenger-এর প্রশ্নের উত্তর দেয়, বাংলা, ইংরেজি বা Banglish-এ। নিশ্চিত না হলে কারণসহ চ্যাটটা আপনার টিমের একজনের কাছে দেয়।',
      sections: [
        {
          title: 'প্রতিদিনের প্রশ্নের সাথে সাথে উত্তর',
          body: 'দাম, ডেলিভারি চার্জ, সাইজ, স্টক, পেমেন্ট: পেজের বেশিরভাগ মেসেজ একই কথা জানতে চায়। উত্তরগুলো একবার যোগ করুন, Chithii দিনরাত কয়েক সেকেন্ডে উত্তর দেবে।',
          points: [
            'নির্দিষ্ট শব্দ বা প্রশ্ন মিললেই automation rule সাথে সাথে উত্তর দেয়',
            'কোনো rule না মিললে AI আপনার knowledge base থেকে উত্তর দেয়',
            'Menu bot-এ গ্রাহক সাধারণ প্রশ্নের জন্য একটা নম্বর বেছে নেয়',
          ],
        },
        {
          title: 'AI জানে কখন থামতে হবে',
          body: 'প্রতিটা AI উত্তরের একটা confidence score থাকে। আপনার ঠিক করা মাত্রার নিচে হলে Chithii আন্দাজে উত্তর দেয় না, কারণসহ চ্যাট আপনার টিমকে দেয়।',
          points: [
            'শুধু খসড়া, নাকি নিজে পাঠাবে, প্রতিটা project-এ আপনি ঠিক করেন',
            'গ্রাহক রেগে থাকলে mood detection AI থামিয়ে দেয়',
            'প্রতিটা স্বয়ংক্রিয় উত্তরে সীমা, বিরতি আর এক চাপে সব বন্ধের ব্যবস্থা',
          ],
        },
        {
          title: 'পুরো টিম এক inbox-এ',
          body: 'Messenger থাকে WhatsApp, Instagram, Telegram আর website chat-এর পাশেই। সবাই পুরো ইতিহাস দেখে, তাই কোনো গ্রাহক দুবার উত্তর পায় না বা বাদ পড়ে না।',
          points: ['নোট, ট্যাগ, priority আর snooze', 'সঠিক মানুষের কাছে স্বয়ংক্রিয় routing', 'কে কোন উত্তর পাঠিয়েছে, সব দেখা যায়'],
        },
        {
          title: 'মেসেজ থেকে অর্ডার পর্যন্ত',
          body: 'চ্যাটেই অর্ডার তৈরি করুন, bKash বা SSLCOMMERZ পেমেন্ট লিংক পাঠান, আর Steadfast, Pathao বা RedX ডেলিভারি বুক করুন, কথোপকথন থেকে না বেরিয়ে।',
          points: ['স্টকসহ পণ্যের তালিকা', 'আপনার নিজের merchant account-এ পেমেন্ট লিংক', 'কুরিয়ার বুকিং আর ট্র্যাকিং'],
        },
      ],
      faqs: [
        {
          q: 'Chithii-তে ফেসবুক পেজ অটো রিপ্লাই কি বিনামূল্যে?',
          a: 'হ্যাঁ। Free প্ল্যানে Facebook Messenger, website chat, automation rule আর AI উত্তর আছে, একজনের জন্য, সময়সীমা ছাড়া। আপনার নিজের AI provider যুক্ত করবেন, আর যতটুকু ব্যবহার করবেন সেটা তাদের সরাসরি দেবেন।',
        },
        {
          q: 'এটা কি বাংলায় উত্তর দিতে পারে?',
          a: 'হ্যাঁ। Chithii বাংলা, ইংরেজি আর “dam koto?” ধরনের Banglish বোঝে, আর গ্রাহকের ভাষাতেই উত্তর দিতে পারে।',
        },
        {
          q: 'AI কি গ্রাহককে ভুল কিছু বলে ফেলবে?',
          a: 'এটা শুধু আপনার যোগ করা তথ্য থেকে উত্তর দেয়, আর আপনার ঠিক করা মাত্রার নিচে হলে আন্দাজ না করে একজন মানুষের কাছে দেয়। চাইলে AI-কে শুধু খসড়া লিখতে দিতে পারেন, তখন প্রতিটা উত্তর একজন মানুষ অনুমোদন করবে।',
        },
        {
          q: 'ফেসবুক পেজ কীভাবে যুক্ত করব?',
          a: 'Chithii-তে sign in করে Settings, Messaging channels-এ গিয়ে Facebook Messenger বেছে নিন, তারপর Meta-তে log in করে পেজ বাছুন। <a href="/integrations/facebook">ধাপে ধাপে নির্দেশনা (ইংরেজিতে)</a>।',
        },
      ],
      ctaTitle: 'আপনি ঘুমালেও পেজ উত্তর দেবে',
      ctaBody: 'Facebook Messenger দিয়ে বিনামূল্যে শুরু করুন, অথবা ডেমো বুক করুন, আমরা আপনার নিজের প্রশ্ন-উত্তর দিয়ে সাজিয়ে দেখাব।',
    },
  },
  {
    slug: 'whatsapp-business-api-bangladesh',
    nav: { en: 'WhatsApp API in Bangladesh', bn: 'বাংলাদেশে WhatsApp API' },
    icon: 'whatsapp',
    related: ['/integrations/whatsapp', '/pricing', '/features#team'],
    en: {
      metaTitle: 'WhatsApp Business API in Bangladesh: shared team inbox',
      description:
        'Connect your WhatsApp number through Meta’s official Cloud API from Bangladesh. One shared inbox for your team, AI replies in Bangla, templates and taka pricing.',
      eyebrow: 'WhatsApp Business Platform · Bangladesh',
      h1: 'The WhatsApp Business API for teams in Bangladesh.',
      lead: 'Connect a number through Meta’s official Cloud API: no phone to keep online and no QR code. Your whole team answers from one inbox, with AI that understands Bangla.',
      sections: [
        {
          title: 'Official, not a workaround',
          body: 'Chithii connects through Meta’s WhatsApp Business Platform, the official way for businesses. Your number keeps working when a phone is off, and you get delivery receipts.',
          points: ['No phone kept online, no QR code', 'Approved message templates after the 24-hour window', 'You choose exactly which numbers to connect'],
        },
        {
          title: 'Many people, one WhatsApp number',
          body: 'Every teammate replies as the business from their own seat. Conversations are routed to one person, timed against your SLA and escalated when they wait too long.',
          points: ['Round robin or least-busy routing', 'Support assignment with a due time', 'Shifts, roster and leave respected'],
        },
        {
          title: 'AI that answers in Bangla',
          body: 'AI replies from your knowledge base in Bangla, English or Banglish, and hands over to a person when it is not confident.',
          points: ['Confidence score on every AI reply', 'AI Copilot drafts and summaries for agents', 'Mood detection for upset customers'],
        },
        {
          title: 'Priced in taka',
          body: 'Paid plans include WhatsApp numbers, five or more seats and unlimited AI replies, priced in taka for Bangladesh. Meta’s own conversation charges are between your business and Meta; Chithii adds nothing to them.',
          points: ['Pay with bKash, cards through SSLCOMMERZ, or bank transfer', 'Try any paid plan free first', '15% off when you pay yearly'],
        },
      ],
      faqs: [
        {
          q: 'What do I need to get the WhatsApp Business API in Bangladesh?',
          a: 'A Meta Business account, a WhatsApp Business Account (you can create one while connecting), a phone number that can receive a verification code and is not on another WhatsApp app, and admin access in Meta Business Suite.',
        },
        {
          q: 'How much does WhatsApp cost on top of Chithii?',
          a: 'Meta charges for some WhatsApp Business Platform conversations under its own pricing, and those charges are between your business and Meta. Chithii adds nothing to them. <a href="/pricing">See Chithii plans in taka</a>.',
        },
        {
          q: 'Can I use the number that is on my phone’s WhatsApp Business app?',
          a: 'When you connect, the number must not already be registered on another WhatsApp app. If your number is on a phone app today, <a href="/contact">ask us</a> about the best way to move it before you start.',
        },
        {
          q: 'Can I send offers to many customers?',
          a: 'You can send Meta-approved message templates to customers outside the 24-hour window. WhatsApp’s own rules on opt-in and template approval apply.',
        },
      ],
      ctaTitle: 'Put your WhatsApp number in front of the whole team',
      ctaBody: 'Start a free trial with your own number, or book a demo and we will walk you through connecting it.',
    },
    bn: {
      metaTitle: 'বাংলাদেশে WhatsApp Business API: টিমের জন্য এক inbox',
      description:
        'বাংলাদেশ থেকে Meta-র অফিসিয়াল Cloud API দিয়ে WhatsApp নম্বর যুক্ত করুন। পুরো টিমের জন্য এক inbox, বাংলায় AI উত্তর, template আর টাকায় দাম।',
      eyebrow: 'WhatsApp Business Platform · বাংলাদেশ',
      h1: 'বাংলাদেশের টিমের জন্য WhatsApp Business API।',
      lead: 'Meta-র অফিসিয়াল Cloud API দিয়ে নম্বর যুক্ত করুন: ফোন চালু রাখতে হয় না, QR code লাগে না। পুরো টিম এক inbox থেকে উত্তর দেয়, আর AI বাংলা বোঝে।',
      sections: [
        {
          title: 'অফিসিয়াল উপায়, ঘুরপথ নয়',
          body: 'Chithii যুক্ত হয় Meta-র WhatsApp Business Platform দিয়ে, যা ব্যবসার জন্য অফিসিয়াল উপায়। ফোন বন্ধ থাকলেও নম্বর চলে, আর মেসেজ পৌঁছানোর খবর পান।',
          points: ['ফোন চালু রাখতে হয় না, QR code নেই', '২৪ ঘণ্টা পেরোলে অনুমোদিত template পাঠানো যায়', 'কোন নম্বর যুক্ত হবে, আপনি ঠিক করেন'],
        },
        {
          title: 'অনেক মানুষ, একটা WhatsApp নম্বর',
          body: 'টিমের প্রত্যেকে নিজের জায়গা থেকে ব্যবসার নামে উত্তর দেয়। প্রতিটা কথোপকথন একজনের কাছে যায়, SLA অনুযায়ী সময় গোনা হয়, আর বেশি দেরি হলে উপরে জানানো হয়।',
          points: ['পালা করে বা সবচেয়ে কম ব্যস্তজনকে routing', 'নির্দিষ্ট সময়সহ support assignment', 'shift, roster আর ছুটি মেনে চলে'],
        },
        {
          title: 'বাংলায় উত্তর দেয় এমন AI',
          body: 'AI আপনার knowledge base থেকে বাংলা, ইংরেজি বা Banglish-এ উত্তর দেয়, আর নিশ্চিত না হলে একজন মানুষের কাছে দেয়।',
          points: ['প্রতিটা AI উত্তরে confidence score', 'এজেন্টদের জন্য AI Copilot-এর খসড়া আর সারাংশ', 'রাগী গ্রাহকের জন্য mood detection'],
        },
        {
          title: 'দাম টাকায়',
          body: 'পেইড প্ল্যানে WhatsApp নম্বর, পাঁচ বা তার বেশি seat আর সীমাহীন AI উত্তর আছে, বাংলাদেশের জন্য টাকায়। Meta-র নিজের conversation চার্জ আপনার ব্যবসা আর Meta-র মধ্যে, Chithii তাতে কিছু যোগ করে না।',
          points: ['bKash, SSLCOMMERZ-এ কার্ড বা ব্যাংক ট্রান্সফারে পেমেন্ট', 'যেকোনো পেইড প্ল্যান আগে বিনামূল্যে চালিয়ে দেখুন', 'বছরে একবার দিলে ১৫% ছাড়'],
        },
      ],
      faqs: [
        {
          q: 'বাংলাদেশে WhatsApp Business API পেতে কী লাগে?',
          a: 'একটা Meta Business account, একটা WhatsApp Business Account (যুক্ত করার সময়ই খোলা যায়), এমন একটা ফোন নম্বর যেটায় verification code আসে আর অন্য কোনো WhatsApp app-এ নেই, আর Meta Business Suite-এ admin access।',
        },
        {
          q: 'Chithii-র বাইরে WhatsApp-এর খরচ কত?',
          a: 'Meta তার নিজের দামে কিছু WhatsApp Business Platform conversation-এর জন্য চার্জ নেয়, আর সেটা আপনার ব্যবসা আর Meta-র মধ্যে। Chithii তাতে কিছু যোগ করে না। <a href="/bn/pricing">টাকায় Chithii-র প্ল্যান দেখুন</a>।',
        },
        {
          q: 'ফোনের WhatsApp Business app-এ থাকা নম্বরটা কি ব্যবহার করা যাবে?',
          a: 'যুক্ত করার সময় নম্বরটা অন্য কোনো WhatsApp app-এ চালু থাকা চলবে না। আপনার নম্বর এখন ফোনের app-এ থাকলে শুরু করার আগে <a href="/contact">আমাদের জিজ্ঞেস করুন</a>, কীভাবে সরানো সবচেয়ে ভালো।',
        },
        {
          q: 'অনেক গ্রাহককে অফার পাঠানো যাবে?',
          a: '২৪ ঘণ্টা পেরোনো গ্রাহকদের Meta-র অনুমোদিত template পাঠাতে পারবেন। গ্রাহকের সম্মতি আর template অনুমোদন নিয়ে WhatsApp-এর নিজের নিয়ম মানতে হবে।',
        },
      ],
      ctaTitle: 'আপনার WhatsApp নম্বর পুরো টিমের সামনে আনুন',
      ctaBody: 'নিজের নম্বর দিয়ে বিনামূল্যে চালিয়ে দেখুন, অথবা ডেমো বুক করুন, আমরা যুক্ত করার ধাপগুলো দেখিয়ে দেব।',
    },
  },
  {
    slug: 'bangla-ai-chatbot',
    nav: { en: 'Bangla AI chatbot', bn: 'বাংলা AI chatbot' },
    icon: 'sparkles',
    related: ['/features#ai', '/ai-transparency', '/pricing'],
    en: {
      metaTitle: 'Bangla AI chatbot for WhatsApp, Messenger and your website',
      description:
        'An AI chatbot that understands Bangla, English and Banglish, answers from your own knowledge and hands over to a person when it is not sure. Use your own AI provider.',
      eyebrow: 'AI and automation · Bangla',
      h1: 'An AI chatbot that understands how your customers actually write.',
      lead: '“bill kivabe dibo?”, “ডেলিভারি কবে?”, “price koto?”. Chithii’s AI reads Bangla, English and Banglish, answers from your knowledge, and replies in the customer’s language.',
      sections: [
        {
          title: 'Answers from your knowledge, not from the internet',
          body: 'Add your answers, policies and product details by hand or by import. The AI replies from that verified knowledge and learns how your team writes, so it sounds like you.',
          points: ['Knowledge base and communication style', 'Conversation Learning finds questions with no answer yet', 'Test changes in an AI sandbox first'],
        },
        {
          title: 'A person takes over when it matters',
          body: 'Each reply carries a confidence score. Below your threshold the AI hands over with the reason, and mood detection pauses it when a customer is upset.',
          points: ['Draft-only or automatic per project', 'Handover reason shown to your team', 'Every AI reply recorded'],
        },
        {
          title: 'Your choice of AI provider',
          body: 'Each workspace picks its own provider and model: Anthropic Claude, OpenAI, Google Gemini, OpenRouter, or a self-hosted model through Ollama. Your keys are stored encrypted.',
          points: ['Pay your provider directly for what you use', 'No charge per AI reply from Chithii', 'Switch providers without losing knowledge'],
        },
        {
          title: 'On every channel at once',
          body: 'The same AI answers WhatsApp, Facebook Messenger, Instagram, Telegram and your website chat, all in one inbox your team watches.',
          points: ['Automation rules and menu bots alongside AI', 'AI Copilot helps agents write replies', 'Rate limits and a kill switch'],
        },
      ],
      faqs: [
        {
          q: 'Does the chatbot really understand Banglish?',
          a: 'Yes. Chithii is built in Dhaka and reads romanised Bangla such as “call koren” or “bill kivabe generate korbo?”, as well as Bangla and English.',
        },
        {
          q: 'Which AI model does it use?',
          a: 'The one you choose for your workspace: Anthropic Claude, OpenAI, Google Gemini, OpenRouter or a self-hosted model. <a href="/ai-transparency">How Chithii uses AI</a>.',
        },
        {
          q: 'How much does the AI cost?',
          a: 'Chithii does not charge per AI reply and AI replies are not capped on any plan. You pay your AI provider directly for what you use.',
        },
        {
          q: 'Can I stop the AI at any time?',
          a: 'Yes. You can switch it to draft-only, change the confidence it needs, or stop all automation at once with the kill switch.',
        },
      ],
      ctaTitle: 'Give your customers answers in their own words',
      ctaBody: 'Start free and add your first answers in minutes, or book a demo to see the AI with your own questions.',
    },
    bn: {
      metaTitle: 'বাংলা AI chatbot: WhatsApp, Messenger আর ওয়েবসাইটের জন্য',
      description:
        'যে AI chatbot বাংলা, ইংরেজি আর Banglish বোঝে, আপনার নিজের তথ্য থেকে উত্তর দেয়, আর নিশ্চিত না হলে মানুষের কাছে দেয়। নিজের AI provider ব্যবহার করুন।',
      eyebrow: 'AI আর automation · বাংলা',
      h1: 'যে AI chatbot বোঝে আপনার গ্রাহকরা আসলে কীভাবে লেখেন।',
      lead: '“bill kivabe dibo?”, “ডেলিভারি কবে?”, “price koto?”। Chithii-র AI বাংলা, ইংরেজি আর Banglish পড়ে, আপনার তথ্য থেকে উত্তর দেয়, আর গ্রাহকের ভাষাতেই লেখে।',
      sections: [
        {
          title: 'উত্তর আপনার তথ্য থেকে, ইন্টারনেট থেকে নয়',
          body: 'আপনার উত্তর, নিয়ম আর পণ্যের তথ্য হাতে লিখে বা import করে যোগ করুন। AI সেই যাচাই করা তথ্য থেকে উত্তর দেয়, আর আপনার টিম কীভাবে লেখে সেটা শিখে নেয়।',
          points: ['knowledge base আর লেখার ধরন', 'Conversation Learning খুঁজে দেয় কোন প্রশ্নের উত্তর এখনো নেই', 'বদলগুলো আগে AI sandbox-এ পরীক্ষা করুন'],
        },
        {
          title: 'দরকারের সময় একজন মানুষ দায়িত্ব নেয়',
          body: 'প্রতিটা উত্তরের একটা confidence score থাকে। আপনার ঠিক করা মাত্রার নিচে হলে AI কারণসহ মানুষের কাছে দেয়, আর গ্রাহক রেগে থাকলে mood detection AI থামায়।',
          points: ['প্রতিটা project-এ শুধু খসড়া বা স্বয়ংক্রিয়', 'কেন মানুষের কাছে দিল, টিম দেখতে পায়', 'প্রতিটা AI উত্তর রেকর্ড থাকে'],
        },
        {
          title: 'কোন AI provider, আপনি বাছেন',
          body: 'প্রতিটা workspace নিজের provider আর model বাছে: Anthropic Claude, OpenAI, Google Gemini, OpenRouter, অথবা Ollama দিয়ে নিজের server-এর model। আপনার key এনক্রিপ্ট করে রাখা হয়।',
          points: ['যতটুকু ব্যবহার, provider-কে সরাসরি দিন', 'Chithii প্রতি AI উত্তরে কিছু নেয় না', 'তথ্য না হারিয়ে provider বদলান'],
        },
        {
          title: 'সব চ্যানেলে একসাথে',
          body: 'একই AI উত্তর দেয় WhatsApp, Facebook Messenger, Instagram, Telegram আর আপনার website chat-এ, সব এক inbox-এ যেটা আপনার টিম দেখে।',
          points: ['AI-র পাশাপাশি automation rule আর menu bot', 'AI Copilot এজেন্টকে উত্তর লিখতে সাহায্য করে', 'সীমা আর এক চাপে সব বন্ধের ব্যবস্থা'],
        },
      ],
      faqs: [
        {
          q: 'chatbot কি সত্যিই Banglish বোঝে?',
          a: 'হ্যাঁ। Chithii ঢাকায় তৈরি, আর “call koren” বা “bill kivabe generate korbo?” ধরনের রোমান হরফের বাংলা পড়তে পারে, বাংলা আর ইংরেজির পাশাপাশি।',
        },
        {
          q: 'কোন AI model ব্যবহার করে?',
          a: 'যেটা আপনি আপনার workspace-এর জন্য বাছবেন: Anthropic Claude, OpenAI, Google Gemini, OpenRouter বা নিজের server-এর model। <a href="/ai-transparency">Chithii কীভাবে AI ব্যবহার করে (ইংরেজিতে)</a>।',
        },
        {
          q: 'AI-র খরচ কত?',
          a: 'Chithii প্রতি AI উত্তরে কিছু নেয় না, আর কোনো প্ল্যানে AI উত্তরের সীমা নেই। যতটুকু ব্যবহার করবেন, AI provider-কে সরাসরি দেবেন।',
        },
        {
          q: 'যেকোনো সময় AI থামাতে পারব?',
          a: 'হ্যাঁ। শুধু খসড়ায় রাখতে পারেন, দরকারি confidence বদলাতে পারেন, অথবা এক চাপে সব automation বন্ধ করতে পারেন।',
        },
      ],
      ctaTitle: 'গ্রাহককে উত্তর দিন তাঁর নিজের ভাষায়',
      ctaBody: 'বিনামূল্যে শুরু করে কয়েক মিনিটে প্রথম উত্তরগুলো যোগ করুন, অথবা ডেমো বুক করে নিজের প্রশ্ন দিয়ে AI দেখে নিন।',
    },
  },
  {
    slug: 'f-commerce',
    nav: { en: 'F-commerce', bn: 'F-commerce' },
    icon: 'bag',
    related: ['/features#commerce', '/integrations#commerce', '/pricing'],
    en: {
      metaTitle: 'F-commerce software: orders, bKash and courier from chat',
      description:
        'For Facebook and Instagram shops in Bangladesh: answer every message, take the order, send a bKash payment link and book Steadfast, Pathao or RedX from the chat.',
      eyebrow: 'F-commerce · Bangladesh',
      h1: 'Run your Facebook shop from one place, from the first message to delivery.',
      lead: 'Messages from your Page, Instagram and WhatsApp arrive in one inbox. Take the order in the chat, collect payment by bKash or SSLCOMMERZ, and book the courier without switching apps.',
      sections: [
        {
          title: 'No more lost orders in the inbox',
          body: 'Every message from Messenger, Instagram and WhatsApp lands in one shared list with status, notes and history, so a customer who asked for the price is never forgotten.',
          points: ['Open, Pending, Snoozed and Resolved on every chat', 'Follow-ups for promised replies and call-backs', 'Tags and priority for important buyers'],
        },
        {
          title: 'Orders and payment in the chat',
          body: 'Keep your products, variants, prices and stock in Chithii. Draft and confirm the order inside the conversation and send a payment link to your own merchant account.',
          points: ['bKash and SSLCOMMERZ payment links', 'A paid link settles the invoice', 'Cancellations and returns tracked'],
        },
        {
          title: 'Courier booking without copy-paste',
          body: 'Book and track deliveries with Steadfast, Pathao Courier and RedX straight from the order, using your own courier accounts.',
          points: ['Booking from the order', 'Tracking in the same place', 'Shopify and WooCommerce orders kept in sync'],
        },
        {
          title: 'Answer faster with AI and rules',
          body: 'Rules reply instantly to “price?”, “delivery charge?” and “size?”. AI answers the rest from your knowledge, in Bangla or Banglish, and hands hard ones to your team.',
          points: ['Menu bots for common questions', 'Leads and pipeline for repeat buyers', 'One client record across every channel'],
        },
      ],
      faqs: [
        {
          q: 'Which couriers does Chithii work with?',
          a: 'Steadfast, Pathao Courier and RedX. You book and track deliveries from the order, using your own courier account at its own fees.',
        },
        {
          q: 'Can customers pay by bKash?',
          a: 'Yes. Send a bKash or SSLCOMMERZ payment link in any chat. The money goes straight into your own merchant account, and a paid link settles the invoice.',
        },
        {
          q: 'Do I need a website?',
          a: 'No. Chithii works with your Facebook Page, Instagram and WhatsApp. If you also have a Shopify or WooCommerce store, products and orders stay in sync.',
        },
        {
          q: 'Which plan do I need for orders and couriers?',
          a: 'Product catalogue, orders and payment links are on every paid plan; courier booking is included from Growth and is an add-on on Starter. <a href="/pricing">Compare plans</a>.',
        },
      ],
      ctaTitle: 'Spend your day selling, not copying order details',
      ctaBody: 'Start a free trial with your Page and WhatsApp, or book a demo and we will set it up for your shop.',
    },
    bn: {
      metaTitle: 'F-commerce software: চ্যাট থেকেই অর্ডার, bKash আর কুরিয়ার',
      description:
        'বাংলাদেশের ফেসবুক আর ইনস্টাগ্রাম শপের জন্য: প্রতিটা মেসেজের উত্তর, অর্ডার নেওয়া, bKash পেমেন্ট লিংক, আর চ্যাট থেকেই Steadfast, Pathao বা RedX বুকিং।',
      eyebrow: 'F-commerce · বাংলাদেশ',
      h1: 'ফেসবুক শপ চালান এক জায়গা থেকে, প্রথম মেসেজ থেকে ডেলিভারি পর্যন্ত।',
      lead: 'পেজ, ইনস্টাগ্রাম আর WhatsApp-এর মেসেজ আসে এক inbox-এ। চ্যাটেই অর্ডার নিন, bKash বা SSLCOMMERZ-এ টাকা নিন, আর app না বদলেই কুরিয়ার বুক করুন।',
      sections: [
        {
          title: 'inbox-এ আর অর্ডার হারাবে না',
          body: 'Messenger, Instagram আর WhatsApp-এর প্রতিটা মেসেজ আসে স্ট্যাটাস, নোট আর ইতিহাসসহ এক তালিকায়, তাই দাম জিজ্ঞেস করা গ্রাহক কখনো ভুলে যাওয়া হয় না।',
          points: ['প্রতিটা চ্যাটে Open, Pending, Snoozed আর Resolved', 'কথা দেওয়া উত্তর আর ফোনের জন্য follow-up', 'গুরুত্বপূর্ণ ক্রেতার জন্য ট্যাগ আর priority'],
        },
        {
          title: 'চ্যাটেই অর্ডার আর পেমেন্ট',
          body: 'পণ্য, variant, দাম আর স্টক Chithii-তে রাখুন। কথোপকথনের ভেতরেই অর্ডার তৈরি আর নিশ্চিত করুন, আর নিজের merchant account-এ পেমেন্ট লিংক পাঠান।',
          points: ['bKash আর SSLCOMMERZ পেমেন্ট লিংক', 'টাকা এলে invoice নিজেই মিটে যায়', 'বাতিল আর ফেরতের হিসাব থাকে'],
        },
        {
          title: 'কপি-পেস্ট ছাড়াই কুরিয়ার বুকিং',
          body: 'অর্ডার থেকেই Steadfast, Pathao Courier আর RedX-এ ডেলিভারি বুক আর ট্র্যাক করুন, নিজের কুরিয়ার account দিয়ে।',
          points: ['অর্ডার থেকে বুকিং', 'একই জায়গায় ট্র্যাকিং', 'Shopify আর WooCommerce-এর অর্ডারও মিলিয়ে রাখা'],
        },
        {
          title: 'AI আর rule দিয়ে তাড়াতাড়ি উত্তর',
          body: '“দাম?”, “ডেলিভারি চার্জ?”, “সাইজ?”-এর উত্তর rule সাথে সাথে দেয়। বাকিগুলো AI আপনার তথ্য থেকে বাংলা বা Banglish-এ দেয়, আর কঠিনগুলো টিমের কাছে দেয়।',
          points: ['সাধারণ প্রশ্নের জন্য menu bot', 'বারবার কেনেন এমন ক্রেতার জন্য lead আর pipeline', 'সব চ্যানেলে একজন গ্রাহকের একটাই রেকর্ড'],
        },
      ],
      faqs: [
        {
          q: 'Chithii কোন কোন কুরিয়ারের সাথে কাজ করে?',
          a: 'Steadfast, Pathao Courier আর RedX। অর্ডার থেকেই ডেলিভারি বুক আর ট্র্যাক করেন, নিজের কুরিয়ার account দিয়ে, তাদের নিজের চার্জে।',
        },
        {
          q: 'গ্রাহক কি bKash-এ টাকা দিতে পারবেন?',
          a: 'হ্যাঁ। যেকোনো চ্যাটে bKash বা SSLCOMMERZ পেমেন্ট লিংক পাঠান। টাকা সরাসরি আপনার নিজের merchant account-এ যায়, আর টাকা এলে invoice মিটে যায়।',
        },
        {
          q: 'ওয়েবসাইট কি লাগবে?',
          a: 'না। Chithii আপনার ফেসবুক পেজ, ইনস্টাগ্রাম আর WhatsApp নিয়ে কাজ করে। Shopify বা WooCommerce শপ থাকলে পণ্য আর অর্ডারও মিলিয়ে রাখে।',
        },
        {
          q: 'অর্ডার আর কুরিয়ারের জন্য কোন প্ল্যান লাগবে?',
          a: 'পণ্যের তালিকা, অর্ডার আর পেমেন্ট লিংক সব পেইড প্ল্যানে আছে। কুরিয়ার বুকিং Growth থেকে অন্তর্ভুক্ত, আর Starter-এ add-on হিসেবে নেওয়া যায়। <a href="/bn/pricing">প্ল্যান তুলনা করুন</a>।',
        },
      ],
      ctaTitle: 'দিন কাটান বিক্রিতে, অর্ডারের তথ্য কপি করে নয়',
      ctaBody: 'পেজ আর WhatsApp দিয়ে বিনামূল্যে চালিয়ে দেখুন, অথবা ডেমো বুক করুন, আমরা আপনার শপের জন্য সাজিয়ে দেব।',
    },
  },
  {
    slug: 'bangladesh',
    nav: { en: 'Chithii for Bangladesh', bn: 'বাংলাদেশের জন্য Chithii' },
    icon: 'globe',
    related: ['/pricing', '/features', '/about'],
    en: {
      metaTitle: 'Customer chat and support software made in Bangladesh',
      description:
        'Chithii is built in Dhaka for businesses in Bangladesh: WhatsApp, Messenger and Instagram in one inbox, AI in Bangla, bKash payments, local couriers and taka pricing.',
      eyebrow: 'Built in Dhaka',
      h1: 'Customer conversations, built for how Bangladesh does business.',
      lead: 'Your customers write on WhatsApp and Facebook, in Bangla and Banglish, and pay by bKash. Chithii is made in Dhaka around exactly that.',
      sections: [
        {
          title: 'The channels Bangladesh uses',
          body: 'WhatsApp, Facebook Messenger, Instagram, Telegram and your website chat in one shared inbox for your whole team.',
          points: ['WhatsApp through Meta’s official Cloud API', 'Facebook Pages and Instagram professional accounts', 'Website chat on your own site'],
        },
        {
          title: 'AI that speaks Bangla and Banglish',
          body: 'The AI understands Bangla, English and romanised Bangla, answers from your knowledge and replies in the customer’s language.',
          points: ['Confidence score and handover to a person', 'Learns your team’s tone', 'Your choice of AI provider'],
        },
        {
          title: 'Local payments and couriers',
          body: 'Send bKash and SSLCOMMERZ payment links into your own merchant account and book Steadfast, Pathao Courier or RedX from the order.',
          points: ['Product catalogue and orders', 'Courier booking and tracking', 'Shopify and WooCommerce sync'],
        },
        {
          title: 'Priced in taka, paid the local way',
          body: 'Taka prices for businesses in Bangladesh, with a free plan and a free trial of every paid plan. Pay with bKash, cards through SSLCOMMERZ or bank transfer.',
          points: ['Reports in Dhaka time, exported to CSV or Excel', 'Support from a team in Dhaka', '15% off yearly plans'],
        },
      ],
      faqs: [
        {
          q: 'Who makes Chithii?',
          a: 'Chithii is built and run in Dhaka by its founders. The name comes from চিঠি, the Bangla word for a letter. <a href="/about">About us</a>.',
        },
        {
          q: 'Can I pay in taka?',
          a: 'Yes. Taka (৳) prices are for businesses in Bangladesh, payable by bKash, cards through SSLCOMMERZ or bank transfer. <a href="/pricing">See prices</a>.',
        },
        {
          q: 'Does it work for small shops as well as large support teams?',
          a: 'Yes. The Free plan suits one person, and paid plans add seats, WhatsApp numbers, routing, SLAs, shifts and reports for bigger teams.',
        },
        {
          q: 'Where is my data kept?',
          a: 'The <a href="/privacy">Privacy Policy</a> and the <a href="/subprocessors">subprocessors page</a> explain what is stored, who processes it and for how long.',
        },
      ],
      ctaTitle: 'Made here, for the way your customers write',
      ctaBody: 'Start free today, or book a demo with our team in Dhaka.',
    },
    bn: {
      metaTitle: 'বাংলাদেশে তৈরি কাস্টমার চ্যাট আর সাপোর্ট software',
      description:
        'Chithii ঢাকায় তৈরি, বাংলাদেশের ব্যবসার জন্য: WhatsApp, Messenger আর Instagram এক inbox-এ, বাংলায় AI, bKash পেমেন্ট, দেশি কুরিয়ার আর টাকায় দাম।',
      eyebrow: 'ঢাকায় তৈরি',
      h1: 'গ্রাহকের সাথে কথোপকথন, বাংলাদেশের ব্যবসার ধরন মেনে।',
      lead: 'আপনার গ্রাহকরা WhatsApp আর ফেসবুকে লেখেন, বাংলা আর Banglish-এ, আর টাকা দেন bKash-এ। Chithii ঢাকায় তৈরি ঠিক এই কথা মাথায় রেখে।',
      sections: [
        {
          title: 'বাংলাদেশ যে চ্যানেলগুলো ব্যবহার করে',
          body: 'WhatsApp, Facebook Messenger, Instagram, Telegram আর আপনার website chat, পুরো টিমের জন্য এক inbox-এ।',
          points: ['Meta-র অফিসিয়াল Cloud API দিয়ে WhatsApp', 'ফেসবুক পেজ আর ইনস্টাগ্রাম professional account', 'নিজের ওয়েবসাইটে website chat'],
        },
        {
          title: 'বাংলা আর Banglish বলা AI',
          body: 'AI বাংলা, ইংরেজি আর রোমান হরফের বাংলা বোঝে, আপনার তথ্য থেকে উত্তর দেয়, আর গ্রাহকের ভাষাতেই লেখে।',
          points: ['confidence score আর মানুষের কাছে হস্তান্তর', 'আপনার টিমের লেখার ধরন শেখে', 'কোন AI provider, আপনি বাছেন'],
        },
        {
          title: 'দেশি পেমেন্ট আর কুরিয়ার',
          body: 'নিজের merchant account-এ bKash আর SSLCOMMERZ পেমেন্ট লিংক পাঠান, আর অর্ডার থেকে Steadfast, Pathao Courier বা RedX বুক করুন।',
          points: ['পণ্যের তালিকা আর অর্ডার', 'কুরিয়ার বুকিং আর ট্র্যাকিং', 'Shopify আর WooCommerce মিলিয়ে রাখা'],
        },
        {
          title: 'দাম টাকায়, পেমেন্ট দেশি উপায়ে',
          body: 'বাংলাদেশের ব্যবসার জন্য টাকায় দাম, বিনামূল্যের প্ল্যান আছে, আর প্রতিটা পেইড প্ল্যান আগে বিনামূল্যে চালিয়ে দেখা যায়। bKash, SSLCOMMERZ-এ কার্ড বা ব্যাংক ট্রান্সফারে দিন।',
          points: ['ঢাকার সময়ে রিপোর্ট, CSV বা Excel-এ export', 'ঢাকার টিমের কাছ থেকে সাপোর্ট', 'বছরের প্ল্যানে ১৫% ছাড়'],
        },
      ],
      faqs: [
        {
          q: 'Chithii কারা বানিয়েছেন?',
          a: 'Chithii ঢাকায় তৈরি, চালান এর প্রতিষ্ঠাতারা। নামটা এসেছে “চিঠি” শব্দ থেকে। <a href="/about">আমাদের সম্পর্কে (ইংরেজিতে)</a>।',
        },
        {
          q: 'টাকায় দাম দেওয়া যাবে?',
          a: 'হ্যাঁ। টাকার (৳) দাম বাংলাদেশের ব্যবসার জন্য, bKash, SSLCOMMERZ-এ কার্ড বা ব্যাংক ট্রান্সফারে দেওয়া যায়। <a href="/bn/pricing">দাম দেখুন</a>।',
        },
        {
          q: 'ছোট দোকান আর বড় সাপোর্ট টিম, দুটোর জন্যই কি চলে?',
          a: 'হ্যাঁ। একজনের জন্য Free প্ল্যান, আর বড় টিমের জন্য পেইড প্ল্যানে আরও seat, WhatsApp নম্বর, routing, SLA, shift আর রিপোর্ট।',
        },
        {
          q: 'আমার তথ্য কোথায় রাখা হয়?',
          a: '<a href="/privacy">Privacy Policy</a> আর <a href="/subprocessors">subprocessors পাতায়</a> লেখা আছে কী রাখা হয়, কারা প্রক্রিয়া করে আর কতদিন (ইংরেজিতে)।',
        },
      ],
      ctaTitle: 'এখানেই তৈরি, আপনার গ্রাহক যেভাবে লেখেন সেভাবে',
      ctaBody: 'আজই বিনামূল্যে শুরু করুন, অথবা ঢাকায় আমাদের টিমের সাথে ডেমো বুক করুন।',
    },
  },
];

export const landingLinks = landings.map((l) => ({ href: `/${l.slug}`, label: l.nav.en }));
