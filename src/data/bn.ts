// Bangla words for the /bn pages. Feature and plan names stay as the app shows them (in English); the
// explanations around them are in Bangla. Facts come from features.ts and pricing.json.

export const groupsBn: Record<string, { eyebrow: string; title: string; intro: string }> = {
  inbox: {
    eyebrow: 'Omnichannel inbox',
    title: 'সব চ্যানেল আসে এক shared inbox-এ',
    intro:
      'WhatsApp, Facebook Messenger, Instagram, Telegram আর আপনার website chat পাশাপাশি থাকে। টিম প্রতিটা কথোপকথন একবারই দেখে, পুরো ইতিহাসসহ, তাই কিছু দুবার উত্তর পায় না বা বাদ পড়ে না।',
  },
  ai: {
    eyebrow: 'AI আর automation',
    title: 'যে AI আপনার তথ্য থেকে উত্তর দেয়, আর জানে কখন থামতে হয়',
    intro:
      'Chithii সাধারণ প্রশ্নের উত্তর দেয় আপনার দেওয়া তথ্য থেকে, আপনার ধরনে, বাংলা, ইংরেজি বা Banglish-এ। নিশ্চিত না হলে চ্যাটটা একজন মানুষের কাছে দেয় আর কারণ জানায়।',
  },
  team: {
    eyebrow: 'টিম আর সাপোর্ট পরিচালনা',
    title: 'গ্রাহক তাগাদা দেওয়ার আগেই ঠিক মানুষের কাছে',
    intro:
      'Routing, SLA, escalation, ticket আর shift সব আছে। অপেক্ষা, দায়িত্ব আর সতর্কবার্তা সময়মতো ঠিক মানুষের কাছে যায়, আর ম্যানেজার অভিযোগ হওয়ার আগেই দেখেন কী দেরি হচ্ছে।',
  },
  reports: {
    eyebrow: 'রিপোর্ট',
    title: 'কী হলো, কে দেখল, আর কোথায় নজর দরকার',
    intro: 'আপনার মেসেজ থেকে তৈরি ২০টার বেশি রিপোর্ট, এক পাতার সারাংশ থেকে প্রতিটা অপেক্ষার হিসাব পর্যন্ত। তারিখ বাছুন, CSV বা Excel-এ নামান।',
  },
  commerce: {
    eyebrow: 'গ্রাহক আর ব্যবসা',
    title: 'প্রথম মেসেজ থেকে টাকা পাওয়া আর ডেলিভারি পর্যন্ত',
    intro:
      'সব চ্যানেলে একজন গ্রাহকের একটাই রেকর্ড, lead-এর pipeline, চ্যাটেই bKash বা SSLCOMMERZ পেমেন্ট, আর Steadfast, Pathao বা RedX কুরিয়ার বুকিং, কথোপকথন থেকে না বেরিয়ে।',
  },
  social: {
    eyebrow: 'Social Studio',
    title: 'অনুমোদনসহ সোশ্যাল পোস্টের পরিকল্পনা আর প্রকাশ',
    intro:
      'ফেসবুক পেজ আর ইনস্টাগ্রামের পোস্ট লিখুন, অনুমোদন দিন, সময় ঠিক করুন, calendar, media library আর AI-র সাহায্যে। একজন মানুষের অনুমোদন ছাড়া কিছুই প্রকাশ হয় না।',
  },
  platform: {
    eyebrow: 'প্ল্যাটফর্ম আর নিয়ন্ত্রণ',
    title: 'অনেক brand নিরাপদে চালানোর জন্য',
    intro: 'প্রতিটা brand বা client-এর জন্য আলাদা project, চালু-বন্ধ করা যায় এমন module, খোলা API, আর কে কী পাঠিয়েছে তার পুরো রেকর্ড।',
  },
};

// Plan limits as pricing.json words them ('5 seats', '1 WhatsApp number'), turned into Bangla.
// Numbers stay in Latin digits, like the prices.
export const limitBn = (s: string) =>
  s
    .replace(/^No WhatsApp number$/, 'WhatsApp নম্বর নেই')
    .replace(/(\d+) seats?/, '$1 জনের seat')
    .replace(/(\d+) projects?/, '$1টা project')
    .replace(/(\d+) WhatsApp numbers?/, '$1টা WhatsApp নম্বর');
