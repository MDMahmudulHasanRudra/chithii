// Blog posts for /blog. Each post is written in the language its readers search in; facts come from
// features.ts, integrations.ts and pricing.json, like the rest of the site.
import { site } from '../config/site';
import { trialDays } from './pricing';

export interface Post {
  slug: string;
  lang: 'en' | 'bn';
  title: string;
  description: string;
  /** ISO date the post was published. */
  date: string;
  /** Date shown to readers, in the post's language. */
  dateLabel: string;
  intro: string[];
  sections: { title: string; body: string[] }[];
  outro: { title: string; body: string[] };
  /** Pages the post links to at the end: [path, label]. */
  related: [string, string][];
}

export const posts: Post[] = [
  {
    slug: 'f-commerce-chat-order',
    lang: 'bn',
    title: 'F-commerce ব্যবসায় চ্যাট থেকে অর্ডার: মেসেজ থেকে ডেলিভারি পর্যন্ত এক জায়গায়',
    description: 'ফেসবুক পেজ, WhatsApp আর Instagram-এর মেসেজ থেকে অর্ডার নিন, bKash-এ টাকা নিন আর কুরিয়ার বুক করুন, এক inbox থেকে।',
    date: '2026-12-17',
    dateLabel: '17 ডিসেম্বর 2026',
    intro: [
      'বাংলাদেশে অনলাইন ব্যবসার বড় অংশ চলে চ্যাটে। গ্রাহক ফেসবুক পেজে দাম জিজ্ঞেস করেন, WhatsApp-এ ছবি পাঠান, Instagram-এ সাইজ জানতে চান। তারপর কেউ খাতায় অর্ডার লেখেন, কেউ bKash নম্বর পাঠান, কেউ কুরিয়ারের সাইটে গিয়ে আলাদা করে বুকিং দেন। মেসেজ বাড়লে এই পথেই অর্ডার হারায়, উত্তর দেরি হয়, আর দুজন একই গ্রাহককে দুবার উত্তর দেন।',
    ],
    sections: [
      {
        title: '১. সব চ্যানেল এক inbox-এ',
        body: [
          'প্রথম কাজ হলো সব মেসেজ এক জায়গায় আনা। Chithii-তে WhatsApp, Facebook Messenger, Instagram, Telegram আর website chat পাশাপাশি থাকে, প্রতিটা গ্রাহকের পুরো ইতিহাসসহ। কে কোন চ্যাট দেখছেন, টিম দেখতে পায়, তাই কেউ বাদ পড়ে না।',
        ],
      },
      {
        title: '২. সাধারণ প্রশ্নের উত্তর AI-কে দিন',
        body: [
          '“দাম কত?”, “ডেলিভারি চার্জ কত?”, “কবে পাব?”, এই প্রশ্নগুলো দিনে বহুবার আসে। আপনার দাম, ডেলিভারির নিয়ম আর পণ্যের তথ্য Chithii-কে শেখালে AI বাংলা, ইংরেজি বা Banglish-এ উত্তর দেয়। আপনি ঠিক করেন AI শুধু খসড়া লিখবে নাকি নিজে উত্তর দেবে, আর নিশ্চিত না হলে চ্যাটটা মানুষের কাছে যায়।',
        ],
      },
      {
        title: '৩. চ্যাট থেকেই অর্ডার আর পেমেন্ট',
        body: [
          'গ্রাহক কিনতে চাইলে কথোপকথন থেকেই অর্ডার তৈরি করুন আর bKash বা SSLCOMMERZ পেমেন্ট লিংক পাঠান। টাকা যায় সরাসরি আপনার নিজের merchant account-এ।',
        ],
      },
      {
        title: '৪. কুরিয়ার বুকিং একই জায়গা থেকে',
        body: ['অর্ডার থেকেই Steadfast, Pathao বা RedX ডেলিভারি বুক আর ট্র্যাক করুন, আলাদা সাইটে না গিয়ে।'],
      },
      {
        title: '৫. কী হলো, দেখে নিন',
        body: ['কত মেসেজ এলো, কতক্ষণে উত্তর গেল, কোন চ্যানেল থেকে বেশি অর্ডার আসছে, রিপোর্টে দেখা যায়, CSV বা Excel-এ নামানো যায়।'],
      },
    ],
    outro: {
      title: 'শুরু করবেন কীভাবে',
      body: [
        `Chithii-তে একজনের জন্য Free প্ল্যান আছে, আর পেইড প্ল্যান ${trialDays} দিন বিনামূল্যে চালিয়ে দেখা যায়। <a href="${site.signupUrl}">signup.chithii.com</a>-এ account খুলে প্রথমে ফেসবুক পেজ যুক্ত করুন, তারপর বাকি চ্যানেল।`,
      ],
    },
    related: [
      ['/bn/f-commerce', 'F-commerce-এর জন্য Chithii'],
      ['/bn/facebook-page-auto-reply', 'ফেসবুক পেজে auto reply'],
      ['/bn/pricing', 'দাম দেখুন'],
    ],
  },
];
