export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface PortfolioSpread {
  id: string;
  creatorName: string;
  creatorRole: string;
  destination: string;
  coordinates: string;
  partnerBrand: string;
  dateLabel: string;
  replyRate: string;
  dealValue: string;
  deliverables: string[];
  exifNote: string;
  usageTerms: string;
  summary: string;
  accentTone: string;
  plateCaption: string;
}

export interface BenefitItem {
  id: string;
  index: string;
  title: string;
  detail: string;
  metric: string;
  span: 'wide' | 'narrow';
}

export interface ProcessStep {
  stepNumber: string;
  timeline: string;
  title: string;
  description: string;
  creatorInput: string;
  agencyOutput: string;
}

export interface TestimonialCase {
  id: string;
  name: string;
  role: string;
  baseCity: string;
  partnerBrand: string;
  date: string;
  beforeState: string;
  changeMade: string;
  outcomeMetric: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReviewSlot {
  id: string;
  dayLabel: string;
  timeLabel: string;
  spotsLeft: number;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'benefits', label: 'Benefits', href: '#benefits' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'proof', label: 'Proof', href: '#proof' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const PORTFOLIO_SPREADS: PortfolioSpread[] = [
  {
    id: 'patagonia',
    creatorName: 'Soren Lindqvist',
    creatorRole: 'Alpine Photographer and Field Director',
    destination: 'Torres del Paine Winter Crossing',
    coordinates: '50.9423 S · 73.4068 W',
    partnerBrand: 'Alpinist Provisions',
    dateLabel: 'Oct 14, 2026',
    replyRate: '41.2% pitch reply rate',
    dealValue: '$6,400 licensing retainer',
    deliverables: [
      '18 raw editorial campaign plates',
      '3 vertical field reels at 4K 60fps',
      '6 month global print and paid social license',
    ],
    exifNote: '35mm · f/2.8 · 1/1000s · ISO 160',
    usageTerms: 'Commercial digital and out of home print through Q2 2027',
    summary:
      'Rebuilt from 420 unsorted Lightroom selects into a focused alpine gear case study with transparent day rates.',
    accentTone: '#18181B',
    plateCaption: 'Dawn ridgeline camp · Grey Glacier approach',
  },
  {
    id: 'kyoto',
    creatorName: 'Camille Deschamps',
    creatorRole: 'Hospitality Visual Storyteller',
    destination: 'Kyoto Ryokan Architectural Study',
    coordinates: '35.0116 N · 135.7681 E',
    partnerBrand: 'Sora Hospitality Group',
    dateLabel: 'Aug 27, 2026',
    replyRate: '36.8% pitch reply rate',
    dealValue: '$5,150 property commission',
    deliverables: [
      '24 architectural interior stills',
      '2 ambient sound bath room tours',
      'Direct booking campaign asset library',
    ],
    exifNote: '50mm · f/4.0 · 1/125s · ISO 400',
    usageTerms: 'Worldwide hospitality web, press kit, and direct mail rights',
    summary:
      'Replaced a generic social link tree with an editorial room study demonstrating direct booking lift for boutique stays.',
    accentTone: '#27272A',
    plateCaption: 'Cedar courtyard rain study · Higashiyama Ward',
  },
  {
    id: 'faroe',
    creatorName: 'Nadia Mansoor',
    creatorRole: 'Coastal Documentary Filmmaker',
    destination: 'Faroe Islands Autumn Fieldwork',
    coordinates: '62.0107 N · 6.7741 W',
    partnerBrand: 'Fjordline Tourism',
    dateLabel: 'Jun 09, 2026',
    replyRate: '38.5% pitch reply rate',
    dealValue: '$7,280 seasonal campaign',
    deliverables: [
      '90 second coastal destination film',
      '15 editorial stills for print magazine',
      'Full storyboard and shot list archive',
    ],
    exifNote: '24mm · f/2.0 · 1/500s · ISO 200',
    usageTerms: 'Tourism board seasonal broadcast and international exhibition',
    summary:
      'Consolidated three scattered Vimeo links into one coherent coastal narrative paired with regional audience demographics.',
    accentTone: '#3F3F46',
    plateCaption: 'Basalt sea stacks at low tide · Kalsoy',
  },
];

export const PROBLEM_VS_SOLUTION = {
  problemTitle: 'Why brand partnership directors skip your current links',
  problemPoints: [
    'Shared Google Drive folders force busy brand managers to wait on slow raw previews without context.',
    'Social profile grids bury commercial hotel and gear campaigns under personal trip updates.',
    'Missing usage terms and vague pricing force three extra email rounds before budgets get approved.',
  ],
  solutionTitle: 'What a Waymark Folio deck communicates in twelve seconds',
  solutionPoints: [
    'Curated destination dossiers pair finished visuals directly with deliverable scope and past partner outcomes.',
    'Verified audience geography and age breakdowns sit beside every case study where buyers expect proof.',
    'Modular rate sheets pre price licensing duration, whitelisting, and usage rights for faster sign off.',
  ],
};

export const BENEFITS: BenefitItem[] = [
  {
    id: 'reply-lift',
    index: '01.',
    title: 'Higher outbound brand pitch replies',
    detail:
      'Replace buried Drive folders with structured destination case studies that answer creative, audience, and licensing questions on one page.',
    metric: '3.4x average pitch reply lift across 143 client launches',
    span: 'wide',
  },
  {
    id: 'licensing-clarity',
    index: '02.',
    title: 'Clear usage pricing without awkward negotiation',
    detail:
      'Present tiered campaign packages, paid usage add ons, and exclusivity terms in an interactive rate sheet built for marketing budgets.',
    metric: '+$1,640 average campaign contract increase',
    span: 'narrow',
  },
  {
    id: 'mobile-first',
    index: '03.',
    title: 'Built mobile first for agency buyers on the move',
    detail:
      'Brand directors review over 64.2% of creator decks on phones between meetings. Every gallery, video reel, and table loads fast on cellular connections.',
    metric: '0.8s median initial mobile paint on 4G connections',
    span: 'narrow',
  },
  {
    id: 'archive-reuse',
    index: '04.',
    title: 'Monetize trips you already shot last year',
    detail:
      'You do not need a new flight to book next quarter. We audit your existing Lightroom catalogs and vertical edits to surface commercial proof immediately.',
    metric: '14 calendar days from raw archive upload to live domain',
    span: 'wide',
  },
];

export const TAGLINE_LINES = [
  'Your best field work',
  'already sits on your drives.',
  'Brands just cannot read it yet.',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    timeline: 'Days 1 to 3',
    title: 'Send raw trip archives',
    description:
      'After your free review, upload up to four past trip folders, existing social insights exports, and three target brand categories.',
    creatorInput: 'Raw Lightroom selects, vertical clips, and audience screenshots',
    agencyOutput: 'Commercial shoot audit and three prioritized case study angles',
  },
  {
    stepNumber: '02',
    timeline: 'Days 4 to 10',
    title: 'Editorial curation and rate architecture',
    description:
      'Our art directors sequence your strongest sequences, write buyer focused captions, and structure your licensing rate sheet.',
    creatorInput: 'One 20 minute asynchronous feedback check on draft spreads',
    agencyOutput: 'Complete portfolio layout, media kit metrics, and usage tiers',
  },
  {
    stepNumber: '03',
    timeline: 'Days 11 to 14',
    title: 'Launch your brand ready deck',
    description:
      'Go live on your custom domain with mobile first templates so you can add future expeditions in twenty minutes without code.',
    creatorInput: 'Final sign off and custom domain DNS connection',
    agencyOutput: 'Live responsive portfolio, PDF export deck, and pitch email kit',
  },
];

export const TESTIMONIALS: TestimonialCase[] = [
  {
    id: 't1',
    name: 'Soren Lindqvist',
    role: 'Alpine Photographer · 28.4k followers',
    baseCity: 'Oslo, Norway',
    partnerBrand: 'Alpinist Provisions',
    date: 'Oct 14, 2026',
    beforeState: 'Before: Sending 18 GB Dropbox links with inconsistent PDF rates.',
    changeMade: 'Change: Launched three alpine case studies with clear 6 month print licensing tiers.',
    outcomeMetric: 'Booked $6,400 winter gear campaign within 19 days',
    quote:
      'For two years I thought my follower count held me back. Once brands saw my winter frames structured like a production pitch with exact deliverables, three outdoor labels replied in the same week.',
  },
  {
    id: 't2',
    name: 'Camille Deschamps',
    role: 'Hospitality Creator · 41.7k followers',
    baseCity: 'Lyon, France',
    partnerBrand: 'Sora Hospitality Group',
    date: 'Aug 27, 2026',
    beforeState: 'Before: Linking boutique hotels to a crowded Instagram grid and Canva flyer.',
    changeMade: 'Change: Built mobile first architectural property dossiers and direct booking metrics.',
    outcomeMetric: 'Closed $5,150 multi property Kyoto residency',
    quote:
      'General managers do not want to scroll past twenty personal reels to judge lighting quality. Waymark Folio turned my Kyoto archive into a room study that justified a four figure production fee.',
  },
  {
    id: 't3',
    name: 'Nadia Mansoor',
    role: 'Coastal Filmmaker · 19.2k followers',
    baseCity: 'Lisbon, Portugal',
    partnerBrand: 'Kestrel Luggage and Fjordline',
    date: 'Jun 09, 2026',
    beforeState: 'Before: Quoting flat barter stays with zero commercial usage terms.',
    changeMade: 'Change: Added modular raw reel licensing and regional audience verification.',
    outcomeMetric: 'Raised average contract value from $1,350 to $4,850',
    quote:
      'Having a rate table that separates shoot production from paid social usage stopped every lowball counteroffer. The free portfolio review alone paid for the whole build in one afternoon.',
  },
];

export const PARTNER_BRANDS = [
  'Alpinist Provisions',
  'Sora Hospitality Group',
  'Fjordline Tourism',
  'Kestrel Luggage',
  'Nordic Rail Collective',
  'Vespera Optics',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What happens during the free portfolio review?',
    answer:
      'You share your current site, Drive folder, or social handles before the call. In 25 minutes on video, an editorial director audits how brand buyers read your work, points out missing commercial signals, and outlines a concrete three step rebuild plan.',
  },
  {
    id: 'faq-2',
    question: 'Do I need more than 50,000 followers before working with you?',
    answer:
      'No. Hospitality groups, tourism boards, and outdoor gear brands regularly license photography and video from creators with 8,000 to 40,000 followers when their portfolio proves production consistency and clear usage rights.',
  },
  {
    id: 'faq-3',
    question: 'How long does it take to launch my finished portfolio?',
    answer:
      'Fourteen calendar days from the moment you share your selected trip folders and audience analytics screenshots.',
  },
  {
    id: 'faq-4',
    question: 'What do I need to hand over at the start?',
    answer:
      'Up to four past trip folders in Google Drive, Lightroom, or Dropbox, three brand categories you want to pitch next quarter, and your latest platform insights exports.',
  },
  {
    id: 'faq-5',
    question: 'Can I update destinations and rate cards myself afterward?',
    answer:
      'Yes. Every portfolio ships with clean destination templates and a modular rate card so you can add new assignments in under twenty minutes without touching code.',
  },
  {
    id: 'faq-6',
    question: 'Do you take a percentage of my brand deals?',
    answer:
      'Never. Waymark Folio charges a transparent flat project fee only if you decide to commission a full build after your free review. You keep 100 percent of every partnership.',
  },
  {
    id: 'faq-7',
    question: 'What if my portfolio misses the brief on the first draft?',
    answer:
      'Every commissioned portfolio includes two full editorial revision rounds within 14 days of delivery, plus a 100 percent refund guarantee if the live build fails to match the approved creative direction.',
  },
  {
    id: 'faq-8',
    question: 'Will my portfolio work cleanly when brand managers open it on mobile?',
    answer:
      'Yes. Over 64.2 percent of brand partnership directors review creator decks on phones between meetings, so every gallery, reel, and rate table is designed mobile first.',
  },
];

export const RISK_REVERSAL_GUARANTEES = [
  {
    title: 'Zero obligation 25 minute audit',
    detail:
      'Walk away from your free portfolio review with a written teardown checklist you can apply yourself, even if you never hire us.',
  },
  {
    title: '14 day revision and refund guarantee',
    detail:
      'Commissioned builds include two full editorial revision passes and a complete refund if the launch deck misses your agreed brief.',
  },
  {
    title: 'Flat project fee, zero commission',
    detail:
      'We never take a percentage of your retainers, licensing renewals, or hospitality contracts. You own the domain, assets, and every deal.',
  },
];

export const REVIEW_SLOTS: ReviewSlot[] = [
  { id: 'slot-1', dayLabel: 'Thu, Dec 10', timeLabel: '09:30 AM EST', spotsLeft: 2 },
  { id: 'slot-2', dayLabel: 'Fri, Dec 11', timeLabel: '01:00 PM EST', spotsLeft: 1 },
  { id: 'slot-3', dayLabel: 'Mon, Dec 14', timeLabel: '11:00 AM EST', spotsLeft: 3 },
  { id: 'slot-4', dayLabel: 'Tue, Dec 15', timeLabel: '04:00 PM EST', spotsLeft: 2 },
];
