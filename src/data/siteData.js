// Central site configuration, corporate navigation, and honest placeholder content.
// Replace social URLs, verified metrics, founder details, and client assets before production launch.

export const COMMUNITY_LINKS = {
  telegram: 'https://t.me/collabindia',
  youtube: 'https://youtu.be/LrbLeQM0NZo',
  whatsapp: 'https://wa.me/919576710977',
  whatsappDisplay: '+91 95767 10977',
  email: 'hello@collabindia.example', // Replace with official business email
};

// Corporate website main navigation
export const CORPORATE_NAV_LINKS = [
  { label: 'Home', to: '/#top', sectionId: 'top', isAnchor: true },
  { label: 'Client Services', to: '/#client-services', sectionId: 'client-services', isAnchor: true },
  { label: 'Our Services', to: '/#our-services', sectionId: 'our-services', isAnchor: true },
  { label: 'Contact Us', to: '/#contact', sectionId: 'contact', isAnchor: true },
  { label: 'Refer', to: '/student-hub', isAnchor: false },
];

// Independent student platform navigation (only rendered on separate student routes)
export const STUDENT_NAV_LINKS = [
  { label: 'Student Hub', to: '/student-hub' },
  { label: 'Free Products', to: '/free-products' },
  { label: 'FAQs', to: '#faqs', isAnchor: true },
];

// Backwards-compatible alias for any standalone references
export const NAV_LINKS = CORPORATE_NAV_LINKS;

// Corporate Home — Section 2: Founder Introduction (no fabricated name or photo)
export const FOUNDER_INFO = {
  badge: 'About the Founder',
  name: 'Founder & Lead Strategist',
  role: 'Collab India',
  headline: 'Built on Trust, Transparency & Real Brand Growth',
  intro:
    'Collab India was started with a simple observation: growing brands often struggle to earn authentic attention, credible online feedback, and consistent digital visibility without losing trust with their audience.',
  vision:
    'Our vision is to bridge ambitious businesses with structured, ethical growth campaigns — combining reputation management, creator collaborations, and audience-first execution so every brand can scale with confidence.',
  approach:
    'Rather than chasing short-term vanity metrics, we focus on understanding each brand’s real goals, designing clear strategies, and delivering honest, brand-safe execution that builds long-term equity.',
  pillars: [
    'Brand-first strategic thinking',
    'Ethical, guideline-aware campaigns',
    'Transparent communication at every stage',
  ],
};

// Corporate Home — Section 3: Our Impact (placeholder values — replace with verified figures)
export const IMPACT_STATS = [
  {
    id: 'brands',
    value: 'XX+',
    label: 'Brands Served',
    icon: 'building',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'experience',
    value: 'X+ Yrs',
    label: 'Experience',
    icon: 'award',
    color: 'from-sky-400 to-blue-600',
  },
  {
    id: 'active-campaigns',
    value: 'XX+',
    label: 'Active Campaigns',
    icon: 'zap',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'projects',
    value: 'XXX+',
    label: 'Projects Completed',
    icon: 'checkCircle',
    color: 'from-emerald-400 to-green-500',
  },
];

export const IMPACT_HIGHLIGHTS = [
  {
    title: 'Stronger Online Trust',
    description: 'Helping businesses maintain credible, balanced brand sentiment across digital touchpoints.',
  },
  {
    title: 'Structured Campaign Delivery',
    description: 'Clear briefs, milestone tracking, and proof-verified workflows from launch to wrap-up.',
  },
  {
    title: 'Multi-Channel Brand Reach',
    description: 'Coordinating creators, digital placements, and engaged communities for cohesive launches.',
  },
  {
    title: 'Long-Term Growth Focus',
    description: 'Prioritizing sustainable brand visibility and genuine feedback over short-lived spikes.',
  },
];

// Corporate Home — Section 4: Client Services
export const SERVICES_LIST = [
  {
    id: 'orm',
    title: 'Brand Reputation Management',
    shortDescription:
      'Build authentic digital trust by monitoring brand perception, encouraging honest customer feedback, and maintaining a credible online presence.',
    icon: 'shieldCheck',
    color: 'from-violet-500 to-purple-600',
    details: [
      'Brand sentiment monitoring across key marketplaces and public review platforms.',
      'Ethical outreach workflows to gather authentic post-purchase customer feedback.',
      'Structured response playbooks to resolve recurring product or service concerns quickly.',
      'Periodic reputation summaries highlighting recurring customer themes and improvement areas.',
    ],
    idealFor: 'D2C brands, emerging startups, and service businesses strengthening buyer trust.',
  },
  {
    id: 'app-ratings',
    title: 'App Ratings & Reviews',
    shortDescription:
      'Help mobile apps gather genuine user testing, onboarding feedback, and transparent rating campaigns aligned with platform guidelines.',
    icon: 'star',
    color: 'from-amber-400 to-orange-500',
    details: [
      'Guided app trial campaigns targeting relevant digital user cohorts.',
      'Actionable UX, bug, and onboarding feedback collected directly from real testers.',
      'Transparent, guideline-aware outreach encouraging honest, experience-based reviews.',
      'Campaign pacing designed to support healthy organic discovery over time.',
    ],
    idealFor: 'EdTech apps, fintech utilities, productivity tools, and consumer mobile apps.',
  },
  {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    shortDescription:
      'Collaborate with relatable creators and micro-influencers to produce authentic short-form videos, reels, and product stories.',
    icon: 'megaphone',
    color: 'from-pink-500 to-rose-500',
    details: [
      'Curated shortlisting of nano and micro creators aligned with your product category.',
      'Clear creative briefs covering hooks, deliverables, disclosure tags, and timelines.',
      'End-to-end coordination from product dispatch to content approval and live posting.',
      'Consolidated campaign links and deliverable tracking after rollout.',
    ],
    idealFor: 'Lifestyle, skincare, tech accessories, food, and youth-facing consumer brands.',
  },
  {
    id: 'growth-campaigns',
    title: 'Growth Campaigns & Brand Promotion',
    shortDescription:
      'Amplify product launches, seasonal offers, and awareness pushes with structured campaign planning designed for real audience engagement.',
    icon: 'sparkles',
    color: 'from-sky-500 to-blue-600',
    details: [
      'Multi-format launch pushes across announcements, creator content, and social placements.',
      'Compelling campaign copy crafted for clarity, transparency, and audience relevance.',
      'Coordinated drop scheduling around product launches, offers, and festive events.',
      'Optional pairing with sampling or discovery-focused awareness initiatives.',
    ],
    idealFor: 'New product launches, festive offers, and direct-to-consumer awareness pushes.',
  },
  {
    id: 'digital-visibility',
    title: 'Digital Brand Visibility',
    shortDescription:
      'Plan practical, goal-driven digital strategies spanning content positioning, conversion-ready flows, and consistent brand discovery.',
    icon: 'trendingUp',
    color: 'from-emerald-400 to-teal-500',
    details: [
      'Channel strategy aligning content, social reach, and campaign landing pages.',
      'Creative ideation for social posts, visual banners, and explainer scripts.',
      'Funnel messaging optimization focused on readability and mobile user experience.',
      'Transparent milestone reporting to refine future campaign iterations.',
    ],
    idealFor: 'Growing brands looking for cohesive digital execution alongside outreach campaigns.',
  },
  {
    id: 'community-growth',
    title: 'Community Growth',
    shortDescription:
      'Design, launch, and nurture active digital communities built on clear rules, moderation, consistent engagement, and brand trust.',
    icon: 'users',
    color: 'from-indigo-500 to-violet-600',
    details: [
      'Community structure setup including welcome guides, rules, and onboarding assets.',
      'Engagement routines such as announcements, FAQs, polls, and helpful updates.',
      'Referral-friendly growth loops with clear verification and spam prevention.',
      'Support workflows that keep member retention and long-term trust high.',
    ],
    idealFor: 'Creator-led brands, D2C communities, EdTech cohorts, and ambassador programs.',
  },
];

// Corporate Home — Section 5: Our Services / How We Help Brands Grow (distinct capability & process view)
export const GROWTH_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Brand Requirements',
    description:
      'We begin by auditing your product, audience, competitive landscape, and specific growth or reputation bottlenecks.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Create Growth Strategies',
    description:
      'We translate objectives into a practical, channel-matched roadmap with clear timelines, messaging, and deliverables.',
    icon: 'compass',
  },
  {
    step: '03',
    title: 'Improve Brand Reputation',
    description:
      'We strengthen customer trust through consistent sentiment monitoring, honest feedback loops, and credible positioning.',
    icon: 'shieldCheck',
  },
  {
    step: '04',
    title: 'Increase Visibility',
    description:
      'We expand discoverability across social platforms, creators, and relevant digital touchpoints where buyers actively look.',
    icon: 'eye',
  },
  {
    step: '05',
    title: 'Run Targeted Campaigns',
    description:
      'We coordinate execution end-to-end — from creative briefs and partner alignment to verification and quality checks.',
    icon: 'rocket',
  },
  {
    step: '06',
    title: 'Deliver Measurable Results',
    description:
      'We share concise wrap-up summaries, audience insights, and clear next-step recommendations to sustain momentum.',
    icon: 'barChart',
  },
];

export const CLIENT_CATEGORIES = [
  {
    title: 'D2C Skincare & Beauty',
    description: 'Product sampling, unboxing feedback, and authentic marketplace presence.',
    tag: 'Industry',
  },
  {
    title: 'Consumer Electronics',
    description: 'Launch buzz, feature discovery, and creator-led product demonstrations.',
    tag: 'Industry',
  },
  {
    title: 'EdTech & Learning Apps',
    description: 'App onboarding, rating workflows, and digital audience outreach.',
    tag: 'Industry',
  },
  {
    title: 'Food & Lifestyle Brands',
    description: 'Trial orders, honest feedback, and organic word-of-mouth momentum.',
    tag: 'Industry',
  },
  {
    title: 'Fashion & Accessories',
    description: 'Everyday essentials, seasonal drops, and styling collaborations.',
    tag: 'Industry',
  },
  {
    title: 'SaaS & Mobile Utilities',
    description: 'Structured user testing feedback, store discovery, and community growth.',
    tag: 'Industry',
  },
];

export const CAMPAIGN_TYPES = [
  {
    title: 'Product Sampling & Honest Reviews',
    summary: 'Connect everyday D2C products with real buyers through transparent campaigns with clear verification rules.',
    highlights: ['Structured slot allocation', 'Proof-tracked submissions', 'Honest feedback focus'],
    badge: 'Consumer Brands',
  },
  {
    title: 'App Discovery & Onboarding Tasks',
    summary: 'Drive genuine first-time product exploration, guided feature trials, and structured user feedback for growing mobile apps.',
    highlights: ['Step-by-step instructions', 'Targeted audience reach', 'Clean campaign reporting'],
    badge: 'Apps & EdTech',
  },
  {
    title: 'Creator & Community Amplification',
    summary: 'Pair micro-influencers with engaged digital channels for authentic launch momentum.',
    highlights: ['Micro-creator matching', 'Multi-channel rollouts', 'Brand-safe briefs'],
    badge: 'Growth Campaigns',
  },
];

// ---- Separate Student Platform Data (kept strictly off the corporate website) ----

export const TASK_STATS = [
  {
    id: 'students',
    value: 'XX,XXX+',
    label: 'Active Students',
    icon: 'users',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'campaigns',
    value: 'XXX+',
    label: 'Task Campaigns',
    icon: 'zap',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'rating',
    value: 'X.X / 5',
    label: 'Student Rating',
    icon: 'star',
    color: 'from-yellow-400 to-amber-400',
  },
  {
    id: 'genuine',
    value: 'Verified',
    label: 'Genuine & Transparent',
    icon: 'shield',
    color: 'from-emerald-400 to-green-500',
  },
];

export const TASK_STEPS = [
  {
    step: 1,
    title: 'Learn',
    description: 'Watch our step-by-step process video on YouTube before starting any campaign.',
    icon: 'youtube',
    accent: 'text-rose-400',
    glow: 'from-rose-500/20 to-violet-500/10',
  },
  {
    step: 2,
    title: 'Join',
    description: 'Join our official Telegram community to receive daily verified task drops and guidelines.',
    icon: 'telegram',
    accent: 'text-sky-400',
    glow: 'from-sky-500/20 to-indigo-500/10',
  },
  {
    step: 3,
    title: 'Do Tasks & Earn',
    description: 'Complete simple tasks accurately, refer friends, and receive eligible campaign rewards.',
    icon: 'coins',
    accent: 'text-amber-400',
    glow: 'from-amber-500/20 to-emerald-500/10',
  },
];

export const FREE_PRODUCT_STEPS = [
  {
    step: 1,
    title: 'Claim a Slot',
    description: 'Check active campaign openings on Telegram and read the exact eligibility & refund terms.',
    icon: 'telegram',
    accent: 'text-sky-600',
  },
  {
    step: 2,
    title: 'Order & Try Product',
    description: 'Purchase through the listed official marketplace link (upfront payment applies where stated).',
    icon: 'package',
    accent: 'text-violet-600',
  },
  {
    step: 3,
    title: 'Review & Get Refund*',
    description: 'Use the product and submit an honest review & proof to receive the eligible refund amount.',
    icon: 'badgeCheck',
    accent: 'text-emerald-600',
  },
];

export const TASK_BENEFITS_STRIP = [
  { icon: 'indianRupee', label: 'No Investment', sub: 'Free to join community' },
  { icon: 'gift', label: 'Earn Rewards', sub: 'Task & referral bonuses' },
  { icon: 'package', label: 'Free Products', sub: 'Refundable review campaigns*' },
  { icon: 'headphones', label: 'Student Support', sub: 'Step-by-step guidance' },
];

export const FREE_BENEFITS_STRIP = [
  { icon: 'shieldCheck', label: 'Verified Campaigns', sub: 'Clear rules before you join' },
  { icon: 'gift', label: 'Useful Products', sub: 'Everyday & branded items' },
  { icon: 'users', label: 'Student Friendly', sub: 'Flexible participation' },
  { icon: 'zap', label: 'Easy & Guided', sub: 'Simple review steps' },
];

export const HOME_FAQS = [
  {
    q: 'Is there any joining fee for Collab India?',
    a: 'No. Joining the Collab India Task & Earning Community on Telegram or WhatsApp is completely free. Never pay anyone claiming to sell a membership or guaranteed task slot.',
  },
  {
    q: 'What does "FREE* / ₹0* (Refundable)" mean on product campaigns?',
    a: 'In refundable review campaigns, participants typically purchase the listed product first through the official marketplace link, use it, and submit an honest review along with the required proof. Once verified against campaign terms, the eligible refund amount (partial or full, as explicitly mentioned in that specific campaign post) is processed. Not every product is completely free upfront.',
  },
  {
    q: 'Are task rewards and referral bonuses guaranteed?',
    a: 'Example reward amounts shown on the site are illustrative placeholders. Actual rewards depend on the specific active campaign, successful completion of all listed steps, and verification by the campaign partner.',
  },
  {
    q: 'Who can participate in Collab India communities?',
    a: 'Our communities are designed primarily for college students and young adults in India who want flexible, beginner-friendly online campaigns with transparent guidelines.',
  },
];

export const FREE_PRODUCT_FAQS = [
  {
    q: 'Do I have to pay upfront for ₹0* products?',
    a: 'Yes, for refundable campaigns you normally place the order upfront using your own payment method on the official marketplace. Always check the campaign post to confirm whether it offers a 100% refund, partial cashback, or a fixed discount before ordering.',
  },
  {
    q: 'When and how is the refund processed?',
    a: 'Refund timelines vary by campaign and are stated inside each Telegram campaign brief—typically after delivery, honest review submission, and verification window completion. Keep your order ID and submission screenshots until settlement.',
  },
  {
    q: 'Must my review be positive to qualify?',
    a: 'No. We encourage genuine, honest feedback based on your actual experience with the product. Review guidelines only cover clarity and valid proof of submission.',
  },
  {
    q: 'Are all products in the showcase always in stock?',
    a: 'Product cards illustrate the kinds of everyday and branded categories featured across campaigns (accessories, skincare, haircare, food, and essentials). Availability changes daily inside our Telegram community.',
  },
];
