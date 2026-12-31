// Demo data for the live inbox on the homepage ("Five channels, one calm workspace").
// Rendered on the server for the first paint (src/components/v5/V5Inbox.astro) and embedded as
// JSON for public/js/home.js, which runs the tabs, search, replies, Copilot, bKash link and
// courier booking. Edit copy or orders here; both the SSR markup and the script follow.

export type InboxChannel = 'whatsapp' | 'messenger' | 'instagram' | 'telegram' | 'webchat';
export type OrderState = 'draft' | 'link_sent' | 'paid' | 'booked';
export type MessageKind = 'customer' | 'ai' | 'agent' | 'system' | 'note' | 'pay' | 'parcel';

export interface InboxMessage {
  id: string;
  from: MessageKind;
  /** Customer text, agent reply, note, AI answer or system line. Pay and parcel cards use their fields below. */
  text?: string;
  time: string;
  /** AI source line, e.g. "Product catalogue and delivery policy". */
  meta?: string;
  /** AI confidence, 0-100. */
  conf?: number;
  /** Agent name shown on outgoing agent bubbles. */
  author?: string;
  /** Pay cards. */
  payStatus?: 'pending' | 'paid';
  amount?: number;
  orderId?: string;
  /** Parcel cards. */
  courier?: string;
  tracking?: string;
}

export interface InboxOrder {
  id: string;
  state: OrderState;
  item: string;
  sku: string;
  stock: string;
  qty: number;
  subtotal: number;
  discountPct: number;
  discount: number;
  city: string;
  delivery: number;
  total: number;
  /** Amount the bKash link asks for (advance for bulk orders, full price otherwise). */
  linkAmount: number;
  paidAt?: string;
  courier?: string;
  tracking?: string;
  /** Courier selected in the picker before booking. */
  courierChoice: string;
}

export interface InboxLabel {
  text: string;
  tone: 'amber' | 'neutral' | 'green';
}

export interface InboxThread {
  id: string;
  name: string;
  initials: string;
  avatar: 'mint' | 'sky' | 'peach' | 'sand' | 'sage';
  channel: InboxChannel;
  channelLabel: string;
  channelShort: string;
  sub: string;
  time: string;
  preview: string;
  meta: string;
  metaTone: 'warn' | 'ok' | 'neutral';
  assignee: string | null;
  assignedLine: string;
  labels: InboxLabel[];
  sla: { tone: 'warn' | 'ok'; label: string; note: string };
  order: InboxOrder | null;
  messages: InboxMessage[];
  suggestion: string;
  /** Set by the script once Copilot's suggestion has been sent. */
  copilotHidden?: boolean;
  draft?: string;
  noteDraft?: string;
}

export interface InboxCourier {
  id: string;
  name: string;
  prefix: string;
  trackingLength: number;
}

export const demoCouriers: InboxCourier[] = [
  { id: 'steadfast', name: 'Steadfast', prefix: 'SF-', trackingLength: 5 },
  { id: 'pathao', name: 'Pathao Courier', prefix: 'PT-', trackingLength: 6 },
  { id: 'redx', name: 'RedX', prefix: 'RX-', trackingLength: 6 },
];

export const inboxDemo = {
  workspace: 'yourshop.chithii.com/inbox',
  threads: [
    {
      id: 'nusrat',
      name: 'Nusrat Jahan',
      initials: 'NJ',
      avatar: 'mint',
      channel: 'whatsapp',
      channelLabel: 'WhatsApp',
      channelShort: 'WA',
      sub: 'Returning client',
      time: '10:04',
      preview: '3 ta nile discount pabo? half advance dile hobe?',
      meta: 'Needs you',
      metaTone: 'warn',
      assignee: 'Rakib',
      assignedLine: 'Sales team · round robin',
      labels: [
        { text: 'High priority', tone: 'amber' },
        { text: 'Kurti', tone: 'neutral' },
        { text: 'Bulk order', tone: 'neutral' },
      ],
      sla: { tone: 'warn', label: '08:42 left', note: 'Due 10:19 · manager alerted if overdue' },
      order: {
        id: '#1042',
        state: 'draft',
        item: 'Blue kurti, M',
        sku: 'KRT-BLU-M',
        stock: '14 in stock',
        qty: 3,
        subtotal: 4350,
        discountPct: 10,
        discount: 435,
        city: 'Dhaka',
        delivery: 60,
        total: 3975,
        linkAmount: 500,
        courierChoice: 'Steadfast',
      },
      messages: [
        { id: 'n1', from: 'customer', text: 'Blue kurti ta M size e ache? Dhaka te koto din lagbe?', time: '10:02' },
        {
          id: 'n2',
          from: 'ai',
          text: 'জি আপু, নীল কুর্তি M সাইজে স্টকে আছে, দাম ৳১,৪৫০। ঢাকার ভেতরে ১–২ দিনে ডেলিভারি, চার্জ ৳৬০।',
          time: '10:02',
          meta: 'Product catalogue and delivery policy',
          conf: 96,
        },
        { id: 'n3', from: 'customer', text: '3 ta nile discount pabo? half advance dile hobe?', time: '10:04' },
      ],
      suggestion: '3 ta nile 10% off dite pari, apu. ৳500 advance bKash e din, baki ta cash on delivery.',
      copilotHidden: false,
      draft: '',
      noteDraft: '',
    },
    {
      id: 'tanvir',
      name: 'Tanvir Ahmed',
      initials: 'TA',
      avatar: 'sky',
      channel: 'messenger',
      channelLabel: 'Messenger',
      channelShort: 'FB',
      sub: 'New customer · Messenger',
      time: '10:01',
      preview: 'Chattogram e delivery charge koto?',
      meta: 'AI answered',
      metaTone: 'ok',
      assignee: null,
      assignedLine: 'Round robin paused',
      labels: [
        { text: 'Delivery', tone: 'neutral' },
        { text: 'Chattogram', tone: 'neutral' },
      ],
      sla: { tone: 'ok', label: 'Met', note: 'AI replied in 00:18 · due 10:16' },
      order: {
        id: '#1044',
        state: 'draft',
        item: 'Olive panjabi, L',
        sku: 'PNJ-OLV-L',
        stock: '9 in stock',
        qty: 1,
        subtotal: 1450,
        discountPct: 0,
        discount: 0,
        city: 'Chattogram',
        delivery: 120,
        total: 1570,
        linkAmount: 1570,
        courierChoice: 'Pathao Courier',
      },
      messages: [
        { id: 't1', from: 'customer', text: 'Chattogram e delivery charge koto?', time: '10:00' },
        {
          id: 't2',
          from: 'ai',
          text: 'চট্টগ্রামে ডেলিভারি চার্জ ৳১২০, ২–৩ দিনে পৌঁছে যাবে। ক্যাশ অন ডেলিভারি অথবা bKash এ পেমেন্ট করতে পারবেন।',
          time: '10:01',
          meta: 'Delivery policy',
          conf: 94,
        },
      ],
      suggestion: 'Chattogram e delivery charge ৳120, 2–3 dine pouchabe. Confirm korte chaile ami bKash link pathai.',
      copilotHidden: false,
      draft: '',
      noteDraft: '',
    },
    {
      id: 'nadia',
      name: 'nadia.styles',
      initials: 'NS',
      avatar: 'peach',
      channel: 'instagram',
      channelLabel: 'Instagram',
      channelShort: 'IG',
      sub: 'Instagram DM · lead',
      time: '09:56',
      preview: 'Is the maroon saree back in stock?',
      meta: 'AI answered',
      metaTone: 'ok',
      assignee: null,
      assignedLine: 'Round robin paused',
      labels: [
        { text: 'Restock', tone: 'neutral' },
        { text: 'Instagram', tone: 'neutral' },
      ],
      sla: { tone: 'ok', label: 'Met', note: 'AI replied in 00:21 · due 10:11' },
      order: {
        id: '#1045',
        state: 'draft',
        item: 'Maroon handloom saree',
        sku: 'SAR-MRN-01',
        stock: '4 in stock',
        qty: 1,
        subtotal: 2200,
        discountPct: 0,
        discount: 0,
        city: 'Dhaka',
        delivery: 60,
        total: 2260,
        linkAmount: 2260,
        courierChoice: 'RedX',
      },
      messages: [
        { id: 'd1', from: 'customer', text: 'Is the maroon saree back in stock?', time: '09:55' },
        {
          id: 'd2',
          from: 'ai',
          text: 'Yes! The maroon handloom saree is back in stock — 4 pieces left at ৳2,200. Want me to reserve one for you?',
          time: '09:56',
          meta: 'Product catalogue · live stock',
          conf: 93,
        },
      ],
      suggestion: 'Yes, we have 4 maroon sarees left at ৳2,200. Shall I send a bKash link to reserve one?',
      copilotHidden: false,
      draft: '',
      noteDraft: '',
    },
    {
      id: 'sadia',
      name: 'Sadia Islam',
      initials: 'SI',
      avatar: 'sand',
      channel: 'telegram',
      channelLabel: 'Telegram',
      channelShort: 'TG',
      sub: 'Returning client · Telegram',
      time: '09:49',
      preview: 'অর্ডারটা কবে পাব?',
      meta: 'Arif · 12:10',
      metaTone: 'neutral',
      assignee: 'Arif',
      assignedLine: 'Support team · shift A',
      labels: [
        { text: 'Order status', tone: 'neutral' },
        { text: 'Telegram', tone: 'neutral' },
      ],
      sla: { tone: 'ok', label: 'Met', note: 'AI replied in 00:14 · due 10:04' },
      order: {
        id: '#1038',
        state: 'booked',
        item: 'Handloom cotton saree',
        sku: 'SAR-HND-04',
        stock: '2 in stock',
        qty: 1,
        subtotal: 1790,
        discountPct: 0,
        discount: 0,
        city: 'Dhaka',
        delivery: 60,
        total: 1850,
        linkAmount: 1850,
        paidAt: 'Yesterday',
        courier: 'Steadfast',
        tracking: 'SF-88241',
        courierChoice: 'Steadfast',
      },
      messages: [
        { id: 's1', from: 'customer', text: 'অর্ডারটা কবে পাব?', time: '09:48' },
        {
          id: 's2',
          from: 'ai',
          text: 'আপনার পার্সেল #1038 গতকাল Steadfast এ বুক করা হয়েছে। ট্র্যাকিং আইডি SF-88241, আজ বিকেলে পৌঁছে যাবে।',
          time: '09:49',
          meta: 'Orders · Steadfast tracking',
          conf: 97,
        },
        { id: 's3', from: 'pay', orderId: '#1038', amount: 1850, payStatus: 'paid', time: 'Yesterday' },
        { id: 's4', from: 'parcel', courier: 'Steadfast', tracking: 'SF-88241', time: '08:10' },
      ],
      suggestion: 'আপনার পার্সেল আজ বিকেলের মধ্যে পৌঁছে যাবে। ট্র্যাকিং নম্বর: SF-88241 (Steadfast)।',
      copilotHidden: false,
      draft: '',
      noteDraft: '',
    },
    {
      id: 'website',
      name: 'Website visitor',
      initials: 'WV',
      avatar: 'sage',
      channel: 'webchat',
      channelLabel: 'Website chat',
      channelShort: 'WEB',
      sub: 'Pricing page · live chat',
      time: '09:38',
      preview: 'Can I pay with bKash?',
      meta: 'AI answered',
      metaTone: 'ok',
      assignee: 'Rakib',
      assignedLine: 'Sales team · round robin',
      labels: [
        { text: 'Paid', tone: 'green' },
        { text: 'New lead', tone: 'neutral' },
      ],
      sla: { tone: 'ok', label: 'Met', note: 'AI replied in 00:22 · due 09:52' },
      order: {
        id: '#1046',
        state: 'paid',
        item: 'Black kurti, L',
        sku: 'KRT-BLK-L',
        stock: '21 in stock',
        qty: 1,
        subtotal: 890,
        discountPct: 0,
        discount: 0,
        city: 'Dhaka',
        delivery: 60,
        total: 950,
        linkAmount: 950,
        paidAt: '09:39',
        courier: '',
        tracking: '',
        courierChoice: 'Steadfast',
      },
      messages: [
        { id: 'w1', from: 'customer', text: 'Can I pay with bKash?', time: '09:37' },
        {
          id: 'w2',
          from: 'ai',
          text: 'Yes! You can pay using a direct bKash or SSLCOMMERZ link right inside this chat. Here is your order for the Black kurti (L) — ৳950 with delivery.',
          time: '09:38',
          meta: 'Payment policy · order #1046',
          conf: 98,
        },
        { id: 'w3', from: 'pay', orderId: '#1046', amount: 950, payStatus: 'paid', time: '09:39' },
      ],
      suggestion: 'Thanks! Your bKash payment is confirmed. Please share your delivery address so we can book the courier.',
      copilotHidden: false,
      draft: '',
      noteDraft: '',
    },
  ] as InboxThread[],
};
