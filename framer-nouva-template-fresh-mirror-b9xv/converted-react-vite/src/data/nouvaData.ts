export interface StatCardItem {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  description: string;
  highlight?: string;
  tail?: string;
}

export interface ShiftItem {
  title: string;
  description: string;
  image: string;
}

export interface FeatureBlockItem {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaLabel?: string;
}

export interface PossibilityItem {
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  popular?: boolean;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STATS_CARDS: StatCardItem[] = [
  {
    value: 47,
    suffix: '%',
    description: 'Nearly half of all working hours are spent on tasks that should never reach a human.',
    highlight: 'Nouva handles them instantly.',
  },
  {
    value: 3.2,
    suffix: 'x',
    decimals: 1,
    description: "Teams that embrace AI don't just work faster — they produce ",
    highlight: 'three times more output',
    tail: ' with the exact same number of people.',
  },
  {
    value: 68,
    suffix: '%',
    description: 'Most professionals know repetitive work is killing their productivity.',
    highlight: 'The majority are still waiting for a solution.',
  },
];

export const SHIFTS: ShiftItem[] = [
  {
    title: 'Track your output',
    description:
      'Nouva monitors your daily output — tasks, words, and momentum — so nothing slips through the cracks.',
    image: '/assets/images/olzMK96vIDGJXNxO1xN2hJfnI6E-e4a07b.png',
  },
  {
    title: 'Stay ahead of goals',
    description:
      'Set targets, track progress, and let Nouva keep your team on pace — automatically, every week.',
    image: '/assets/images/F7hv7r6RqW38qVtDt6WNuz3P9CQ-a4f820.png',
  },
  {
    title: 'See where time goes',
    description:
      "Nouva breaks down every task by type — so you always know what's getting done and what needs attention.",
    image: '/assets/images/KhD21NAtOVUkyt8jr0NasjstDeg-c56f39.png',
  },
];

export const FEATURE_BLOCKS: FeatureBlockItem[] = [
  {
    eyebrow: 'Output Analytics',
    title: 'Your output, growing every day',
    description:
      'Nouva tracks everything your team produces — daily, weekly, monthly — and shows you exactly where you stand.',
    image: '/assets/images/sPxjbIXvdQBm54sT9oTiOV9imaE-460e1e.png',
    ctaLabel: 'Get started',
  },
  {
    eyebrow: 'Multi-Format Briefs',
    title: 'From one brief, every format you need',
    description:
      'Brief Nouva once and get every format your workflow demands — adapted, structured, and ready to go.',
    image: '/assets/images/UNKECvYuOt8BX4mHoDydbr8TrGs-3241dc.png',
    ctaLabel: 'Get started',
  },
  {
    eyebrow: 'Instant Execution',
    title: 'Do in minutes what used to take hours',
    description:
      'Teams using Nouva complete the same work in a fraction of the time — without cutting corners or sacrificing quality.',
    image: '/assets/images/oJOYwNTtIhhBSzkaQd8o02tR3D4-cfb707.png',
    ctaLabel: 'Get started',
  },
];

export const POSSIBILITIES: PossibilityItem[] = [
  {
    icon: '✦',
    title: 'Brand consistency',
    description: 'Every output sounds like you — no matter who on your team created it.',
  },
  {
    icon: '◈',
    title: 'Multi-format output',
    description: 'One input. Every format your workflow needs, ready instantly.',
  },
  {
    icon: '⚡',
    title: 'Built-in optimization',
    description: 'Every output is structured and optimized from the very first draft.',
  },
  {
    icon: '◎',
    title: 'Team collaboration',
    description: 'Create, review, and publish together — in one shared workspace.',
  },
  {
    icon: '▣',
    title: 'Analytics & insights',
    description: 'Track what performs and focus your energy where it matters most.',
  },
  {
    icon: '∞',
    title: 'Unlimited output',
    description: 'No caps, no limits. Produce as much as your team needs.',
  },
];

export const OTHER_TOOLS_POINTS = [
  'Disconnected tools, broken workflows',
  'Manual tasks that eat your day',
  'No visibility into team output',
  'Generic results, no customization',
  'Built for one user, not teams',
  'Hours wasted on repetitive work',
];

export const NOUVA_POINTS = [
  'Everything your team needs in one place',
  'AI handles the repetitive work for you',
  'Full visibility into what gets done',
  'Tailored to your workflow and voice',
  'Built for teams of any size',
  'From idea to output in minutes',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "Nouva cut our team's workload in half. Tasks that used to take hours now take minutes.",
    name: 'Sarah Mitchell',
    role: 'Platform Engineer',
    avatar: '/assets/images/GTixWkG3xzgCHSiGEGlw2ImbJNk-72d28a.png',
  },
  {
    quote: 'I was skeptical about AI tools. Nouva changed my mind in the first ten minutes.',
    name: 'James Okafor',
    role: 'CMO at BrightLayer',
    avatar: '/assets/images/62rLb7wkZinJCVN6AjgjzxxGU-044e36.png',
  },
  {
    quote: 'It feels like having an extra team member on call — without the overhead.',
    name: 'Emma Larsson',
    role: 'Head of Marketing at Volta',
    avatar: '/assets/images/1PWXtzoNrtZs6WoKsh73praY5k-73a77f.png',
  },
  {
    quote: 'Before Nouva, coordinating our workflow took longer than the actual work. Not anymore.',
    name: 'Daniel Park',
    role: 'Founder at Stackly',
    avatar: '/assets/images/TkBs2WgWXtsX5vbQ8a56tURZ0w-fc2b79.png',
  },
  {
    quote: "Our team produces twice the output with the same headcount. That's the only metric that matters.",
    name: 'Priya Nair',
    role: 'Freelance Consultant',
    avatar: '/assets/images/Pcc6eNI9kI6w61JRhGQQrK0ew4-a53f6c.png',
  },
  {
    quote: 'I stopped dreading Monday mornings. Nouva handles the heavy lifting before I even sit down.',
    name: 'Tom Eriksson',
    role: 'Growth Lead at Novu',
    avatar: '/assets/images/AR5O3jk64IZQ6ybHBtJ5xK1n4E-d5e776.png',
  },
  {
    quote: 'Every output sounds exactly like us — consistent, on-brand, and ready to go.',
    name: 'Aisha Kamara',
    role: 'Brand Strategist at Fuse',
    avatar: '/assets/images/1fpphqCQ7qk4J87HhsxN2tXbs-d57e10.png',
  },
  {
    quote: "Nouva doesn't just automate — it thinks about structure, tone, and audience before I even ask.",
    name: 'Lucas Webb',
    role: 'Digital Marketing Manager',
    avatar: '/assets/images/FG6UEr7nt81hSAUv0qeYL0bAfeo-387ef7.png',
  },
  {
    quote: 'Every format, every tone, every audience — It adapts without us explaining ourselves.',
    name: 'Nina Hoffman',
    role: 'Co-founder at Loopkit',
    avatar: '/assets/images/8tLNmX0goyWycvA9KVcWrWVe4-0097d5.png',
  },
  {
    quote: 'We replaced three separate tools with Nouva. Our workflow is cleaner and improved.',
    name: 'Marcus Chen',
    role: 'Social Media Lead at Pylon',
    avatar: '/assets/images/iP1zyPg7UBj8Sw9nQtlrAD4Ubw-61e01f.png',
  },
  {
    quote: 'Optimization used to be an afterthought. Now every deliverable we ship is structured from the start.',
    name: 'Rachel Torres',
    role: 'Content Strategist at Merge',
    avatar: '/assets/images/zFPMqU0KyETAR5SeBQMhyAYA-825780.png',
  },
  {
    quote: 'We onboarded Nouva on a Friday. By Monday, the entire team was already using it daily.',
    name: 'Oliver Grant',
    role: 'Head of Product at Briefcase',
    avatar: '/assets/images/G5Hh3PCX6gSc2eYxGXMloz5xzA-698273.png',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for individuals who want to explore what AI can do.',
    features: [
      '30 drafts per month',
      '3 content formats',
      'Basic tone adjustment',
      'Export to docs',
      'Email support',
    ],
    ctaLabel: 'Get started',
  },
  {
    name: 'Pro',
    popular: true,
    monthlyPrice: 15,
    yearlyPrice: 12,
    description: 'For teams who need more output without adding more headcount.',
    features: [
      'Unlimited drafts',
      'All content formats',
      'Brand voice training',
      'SEO optimization',
      'Priority support',
    ],
    ctaLabel: 'Get started',
  },
  {
    name: 'Teams',
    monthlyPrice: 25,
    yearlyPrice: 20,
    description: 'For growing teams who need a scalable workflow at speed.',
    features: [
      'Everything in Pro',
      'Up to 15 members',
      'Shared brand voice',
      'Team workspace',
      'Dedicated support',
    ],
    ctaLabel: 'Get started',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is Nouva really that different from ChatGPT?',
    answer:
      'Yes. Nouva is built specifically for team workflows — with automation, output tracking, and collaboration built in. ChatGPT is a general tool. Nouva is a productivity platform.',
  },
  {
    question: 'Will it actually adapt to how we work?',
    answer:
      "That's the whole point. Nouva learns your team's processes, preferences, and patterns — so every output feels like it was made for you, not generated for everyone.",
  },
  {
    question: 'How much can my team produce with Nouva?',
    answer:
      'Pro and Teams plans are unlimited. Starter plans include 30 tasks per month — enough to get started and see the difference immediately.',
  },
  {
    question: 'What kind of workflows does Nouva support?',
    answer:
      'Content creation, task automation, team collaboration, reporting, and more. New workflow types are added regularly based on user feedback.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      "Absolutely. No contracts, no cancellation fees. You're in full control — cancel or downgrade whenever you want.",
  },
  {
    question: 'Is my data private?',
    answer:
      'Yes. Everything your team produces in Nouva is fully encrypted and never shared with third parties. Your data is yours — always.',
  },
];
