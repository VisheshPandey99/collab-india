// Central site configuration, verified Collab India portfolio data (Est. 2019), and student community config.

export const COMMUNITY_LINKS = {
  telegram: 'https://t.me/collabindia',
  youtube: 'https://youtu.be/LrbLeQM0NZo',
  whatsapp: 'https://wa.me/917520462390',
  whatsappDisplay: '+91 75204 62390',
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

export const NAV_LINKS = CORPORATE_NAV_LINKS;

// Verified Founder & CEO details (from official Collab India Portfolio PDF)
export const FOUNDER_INFO = {
  badge: 'About the Founder',
  name: 'Banti Kumar',
  role: 'Founder & CEO — Collab India',
  meta: 'Collab India · Est. 2019 · India & Dubai',
  headline: 'Leading Reputation Management Since 2019',
  intro:
    "The Founder & CEO of Collab India — one of India's most trusted Reputation Management agencies. Since 2019, Banti Kumar has personally architected and executed 250+ brand campaigns across Gaming, Finance, Fashion, EdTech, Short Video and Social Media — delivering over 1 Million verified reviews and engagements for leading brands across India and Dubai.",
  vision:
    'His strategic vision, deep industry knowledge, and relentless commitment to results have made Collab India the go-to partner for brands that demand nothing but excellence.',
  approach:
    'Gaming · Finance · Fashion · EdTech · Short Video · Social Media · India & Dubai',
  pillars: [
    'Visionary leader — builds lasting brand reputations, not just short-term numbers',
    '7+ years mastering Gaming, Finance, Fashion, EdTech & Short Video verticals',
    'Personally delivered 1M+ reviews and millions of social media engagements',
    'Runs 25+ simultaneous campaigns — zero delays, zero compromises, always on time',
    'Expert in profile management, influencer campaigns & brand reputation recovery',
    'Trusted by 250+ brands — Indian startups to global luxury brands in Dubai',
  ],
};

// Verified Impact Metrics (Page 1 of Collab India Portfolio PDF)
export const IMPACT_STATS = [
  {
    id: 'experience',
    value: '7+',
    label: 'Years Experience',
    icon: 'award',
    color: 'from-sky-400 to-blue-600',
  },
  {
    id: 'brands',
    value: '250+',
    label: 'Brands Served',
    icon: 'building',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'active-campaigns',
    value: '25+',
    label: 'Active Campaigns',
    icon: 'zap',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'reviews',
    value: '1M+',
    label: 'Reviews Delivered',
    icon: 'checkCircle',
    color: 'from-emerald-400 to-green-500',
  },
];

// Real Case Studies — Before & After (Page 4 of Portfolio PDF)
export const CASE_STUDIES = [
  {
    brand: 'Zilo',
    category: 'Fashion App',
    beforeRating: '3.9★',
    beforeReviews: '229 reviews',
    afterRating: '4.4★',
    afterReviews: '752 reviews',
    summary: '+0.5 Rating · +523 Reviews',
    accent: 'from-lime-400 to-emerald-500',
  },
  {
    brand: 'India Filings',
    category: 'Business Platform',
    beforeRating: '3.5★',
    beforeReviews: '3,621 reviews',
    afterRating: '4.6★',
    afterReviews: '4,186 reviews',
    summary: '+1.1 Rating · +565 Reviews',
    accent: 'from-orange-400 to-emerald-500',
  },
  {
    brand: 'Spare8',
    category: 'Finance App',
    beforeRating: '3.6★',
    beforeReviews: '1,318 reviews',
    afterRating: '4.0★',
    afterReviews: '1,517 reviews',
    summary: '+0.4 Rating · +199 Reviews',
    accent: 'from-violet-500 to-indigo-600',
  },
  {
    brand: 'A23 Rummy',
    category: 'Gaming Platform',
    beforeRating: '4.6★',
    beforeReviews: '46,000 reviews',
    afterRating: '4.2★',
    afterReviews: '1,25,000 reviews',
    summary: '+79,000 Reviews in ~1.2 Years',
    accent: 'from-sky-500 to-blue-700',
  },
];

// Featured Brands & Full Client Roster (Page 5 of Portfolio PDF)
export const FEATURED_CLIENTS = [
  { name: 'A23 Rummy', category: 'Gaming' },
  { name: 'Zilo', category: 'Fashion' },
  { name: 'India Filings', category: 'Business' },
  { name: 'VuSport', category: 'Sports' },
  { name: 'Fantasy Akhada', category: 'Gaming' },
  { name: 'Spare8', category: 'Finance' },
];

export const ALL_CLIENTS_LIST = [
  'KreditBee',
  'Big Basket',
  'Credit Bhi',
  'Ship Rocket',
  'WhiteHat Junior',
  'Dream Eleven',
  'Josh App',
  'Moj App',
  'Snapdragon',
  'Vigilantie (HDFC)',
  'Slice',
  'Riffs Perfumes (Dubai)',
  'Kanaz Perfumes (India)',
  'Sixer App',
  'Hotstar',
  '40+ more brands',
];

// Services Delivered — "What We Deliver — Across Every Platform" (Page 3 of Portfolio PDF)
export const SERVICES_LIST = [
  {
    id: 'app-ratings',
    step: '01',
    tag: 'Core Service',
    title: 'App Ratings & Reviews',
    shortDescription:
      'Play Store & iOS — up to 700 reviews/day. Rating maintained 3.5–5★. Our #1 specialty and strongest service.',
    icon: 'star',
    color: 'from-amber-400 to-orange-500',
    details: [
      'Play Store & iOS review execution scaling up to 700 reviews/day.',
      'Rating maintained consistently between 3.5★ and 5★.',
      'Trusted across Gaming, Finance, Fashion, and Business platforms.',
      'Dedicated pacing, monitoring, and transparent campaign delivery.',
    ],
    idealFor: 'Consumer mobile apps, Gaming, Fintech, EdTech, and D2C apps.',
  },
  {
    id: 'app-installs',
    step: '02',
    tag: 'Growth',
    title: 'App Installs & ASO',
    shortDescription:
      'Real-device installs, keyword ranking, iOS & Android. Boost your Play Store visibility and rank fast.',
    icon: 'trendingUp',
    color: 'from-emerald-400 to-teal-500',
    details: [
      'Real-device installs across Android and iOS platforms.',
      'Targeted keyword ranking support to lift store discoverability.',
      'Optimized pacing built for sustainable Play Store visibility.',
      'Proven support for high-volume launch and seasonal pushes.',
    ],
    idealFor: 'New app launches, short video platforms, and growing mobile utilities.',
  },
  {
    id: 'social-media',
    step: '03',
    tag: 'Social Media',
    title: 'Instagram & YouTube',
    shortDescription:
      'Followers, likes, comments, views, saves, watch time — authentic growth across all social platforms.',
    icon: 'megaphone',
    color: 'from-pink-500 to-rose-500',
    details: [
      'Comprehensive growth across followers, likes, comments, saves, and views.',
      'YouTube watch time, engagement, and audience momentum campaigns.',
      'Proven experience with luxury perfume, fashion, and tech brands.',
      'Coordinated campaigns across India and Dubai markets.',
    ],
    idealFor: 'Luxury brands, D2C labels, creators, and consumer media platforms.',
  },
  {
    id: 'telegram-engagement',
    step: '04',
    tag: 'Engagement',
    title: 'Telegram & All Platforms',
    shortDescription:
      'Channel growth, members, upvotes, shares, reactions — every platform covered under one expert roof.',
    icon: 'sparkles',
    color: 'from-sky-500 to-blue-600',
    details: [
      'Telegram channel growth, active member outreach, and post reactions.',
      'Cross-platform upvotes, shares, and engagement support.',
      'Unified campaign coordination across all major digital channels.',
      'Scalable execution tailored to campaign volume and timeline.',
    ],
    idealFor: 'Communities, product launches, media platforms, and digital brands.',
  },
  {
    id: 'acquisition',
    step: '05',
    tag: 'Acquisition',
    title: 'Signups, Leads & Users',
    shortDescription:
      'App registrations, referrals, lead gen for EdTech, Finance, Gaming and more real user acquisition.',
    icon: 'users',
    color: 'from-indigo-500 to-violet-600',
    details: [
      'Structured app registrations and referral-driven onboarding flows.',
      'Targeted user acquisition for EdTech, Finance, and Gaming verticals.',
      'Clear verification workflows ensuring genuine lead quality.',
      'Thousands of registrations delivered for leading Indian brands.',
    ],
    idealFor: 'EdTech, Fintech, Gaming, and high-growth digital startups.',
  },
  {
    id: 'profile-influencer',
    step: '06',
    tag: 'Brand Strategy',
    title: 'Profile & Influencer Mgmt',
    shortDescription:
      'Profile management, short video promos, influencer outreach & direct/indirect brand collaborations.',
    icon: 'shieldCheck',
    color: 'from-violet-500 to-purple-600',
    details: [
      'End-to-end profile management and brand reputation recovery.',
      'Short video promos and curated influencer outreach campaigns.',
      'Direct and indirect brand collaborations across India & Dubai.',
      'Consistent brand voice protecting long-term digital equity.',
    ],
    idealFor: 'Brands strengthening reputation recovery, luxury positioning, and creator reach.',
  },
];

// Industries We Have Mastered (Page 6 of Portfolio PDF)
export const CLIENT_CATEGORIES = [
  {
    step: '01',
    title: 'Gaming & Fantasy',
    description:
      'A23 Rummy, Fantasy Akhada, VuSport — 1M+ reviews delivered. Deep expertise in gaming audience dynamics and seasonal campaigns.',
    tag: 'Expertise',
  },
  {
    step: '02',
    title: 'Finance & Fintech',
    description:
      'Spare8, KreditBee, India Filings, Slice — rating recovery and growth in the highly regulated fintech space.',
    tag: 'Expertise',
  },
  {
    step: '03',
    title: 'Fashion & Lifestyle',
    description:
      'Zilo — transformed 3.9 → 4.4 rating with 523+ reviews. Play Store and Instagram reputation management for fashion brands.',
    tag: 'Expertise',
  },
  {
    step: '04',
    title: 'EdTech & Education',
    description:
      "WhiteHat Junior, Sixer App — thousands of signups, registrations and user acquisition for India's top EdTech brands.",
    tag: 'Expertise',
  },
  {
    step: '05',
    title: 'Short Video & Media',
    description:
      "Josh App, Moj App, Hotstar — installs, views, watch time and engagement for India's biggest short video platforms.",
    tag: 'Expertise',
  },
  {
    step: '06',
    title: 'Perfume & Luxury Brands',
    description:
      'Riffs (Dubai) & Kanaz (India) — social media reputation management and Instagram growth for premium perfume brands.',
    tag: 'Expertise',
  },
];

// Our Journey — 7 Years of Excellence 2019 → 2026 (Page 7 of Portfolio PDF)
export const JOURNEY_TIMELINE = [
  {
    year: '2019',
    title: 'Starting Strong',
    description:
      'KreditBee (600–700 reviews/day · 1 Year) · Big Basket (100/day) · Ship Rocket (150/day) · First clients, first trust built',
  },
  {
    year: '2020',
    title: 'Expanding Into New Markets',
    description:
      'Josh App · Moj App · VuSport (~2K/month) · Slice App · Multiple Fintech & Loan apps across India',
  },
  {
    year: '2021–22',
    title: 'EdTech, Gaming & Profiles',
    description:
      'WhiteHat Junior · Sixer App · Dream Eleven · Snapdragon 2L+ followers · Profile management campaigns',
  },
  {
    year: '2023–24',
    title: 'Milestone — A23 Rummy',
    description:
      '1.25 Lakh+ reviews in ~1.2 years · Largest single campaign in Collab India history',
  },
  {
    year: '2025–26',
    title: 'Global Reach — 25+ Active',
    description:
      'Zilo · India Filings · Spare8 · Riffs Dubai · Kanaz India · 25+ live campaigns across India & Dubai',
  },
];

// Why Choose Us — "We Deliver What Others Only Promise" (Page 8 of Portfolio PDF)
export const IMPACT_HIGHLIGHTS = [
  {
    step: '01',
    title: '7+ Years of Unmatched Experience',
    description:
      "Since 2019, personally led every campaign. 250+ brands, every industry. We didn't just enter reputation management — we mastered it.",
  },
  {
    step: '02',
    title: 'All Platforms Under One Expert Roof',
    description:
      'Play Store, iOS, Instagram, YouTube, Telegram, short video — one expert team handles everything seamlessly, without excuses.',
  },
  {
    step: '03',
    title: 'We Know What Brands Truly Need',
    description:
      'Not just numbers — real reach, real growth, real results. We understand what makes a brand grow AND sustain. Every time, on time.',
  },
  {
    step: '04',
    title: 'Multi-Industry Mastery',
    description:
      'Gaming, Finance, Fashion, EdTech, Short Video, Perfume — we adapt and excel in every vertical with industry-specific strategies.',
  },
  {
    step: '05',
    title: 'Scalable — Any Volume, Any Timeline',
    description:
      '100 reviews/day or 1.25 Lakh+ per year — our large team scales instantly. No delays. No compromises. Always delivered on time.',
  },
  {
    step: '06',
    title: 'Trusted by 250+ Brands Worldwide',
    description:
      'From Indian startups to Dubai luxury brands — Collab India is the trusted partner for reputation management across borders.',
  },
];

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
      'We expand discoverability across Play Store, iOS, Instagram, YouTube, Telegram, and short video platforms.',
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
    value: '25+',
    label: 'Active Campaigns',
    icon: 'zap',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'rating',
    value: '1M+',
    label: 'Reviews Delivered',
    icon: 'star',
    color: 'from-yellow-400 to-amber-400',
  },
  {
    id: 'genuine',
    value: 'Since 2019',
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
