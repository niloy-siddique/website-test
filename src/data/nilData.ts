import { EMBEDDED_LOGO, EMBEDDED_PHOTOS } from './embeddedImages';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/products'
  | '/sustainability'
  | '/global-network'
  | '/insights'
  | '/contact';

export const IMAGES = {
  logo: EMBEDDED_LOGO,
  heroEditorial: EMBEDDED_PHOTOS.heroAtelier,
  serviceManufacturing: EMBEDDED_PHOTOS.manufacturingFloor,
  fabricSwatches: EMBEDDED_PHOTOS.textileSwatches,
  brandIntroAtelier: EMBEDDED_PHOTOS.heroAtelier,
  serviceSourcing: EMBEDDED_PHOTOS.qualityShowroom,
  qualityInspection: EMBEDDED_PHOTOS.qualityShowroom,
  serviceMerchandising: EMBEDDED_PHOTOS.manufacturingFloor,
  supplyChain: EMBEDDED_PHOTOS.qualityShowroom,
  logisticsPort: EMBEDDED_PHOTOS.manufacturingFloor,
  catKnitwear: EMBEDDED_PHOTOS.knitwearWoven,
  catWoven: EMBEDDED_PHOTOS.knitwearWoven,
  catDenim: EMBEDDED_PHOTOS.denimOuterwear,
  outerwearEditorial: EMBEDDED_PHOTOS.denimOuterwear,
  activewearEditorial: EMBEDDED_PHOTOS.knitwearWoven,
  catActivewear: EMBEDDED_PHOTOS.denimOuterwear,
  catCasualwear: EMBEDDED_PHOTOS.knitwearWoven,
  catAccessories: EMBEDDED_PHOTOS.textileSwatches,
  sustainabilityCotton: EMBEDDED_PHOTOS.textileSwatches,
  insightsFeatured: EMBEDDED_PHOTOS.heroAtelier,
  sustainabilityLab: EMBEDDED_PHOTOS.textileSwatches,
  officeEurope: EMBEDDED_PHOTOS.qualityShowroom,
  leadershipPortrait1: EMBEDDED_PHOTOS.knitwearWoven,
  leadershipPortrait2: EMBEDDED_PHOTOS.denimOuterwear,
  leadershipPortrait3: EMBEDDED_PHOTOS.heroAtelier,
};

export interface HeroScene {
  id: number;
  label: string;
  img: string;
  tag: string;
  caption: string;
  alt: string;
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: 0,
    label: '01 Atelier',
    img: IMAGES.heroEditorial,
    tag: 'European Editorial Studio',
    caption: 'Pattern precision & fit engineering',
    alt: 'European fashion atelier and garment production studio',
  },
  {
    id: 1,
    label: '02 Factory',
    img: IMAGES.serviceManufacturing,
    tag: 'Vetted Production Floor',
    caption: 'Inline stitching & quality oversight',
    alt: 'Garment manufacturing floor with precision sewing',
  },
  {
    id: 2,
    label: '03 Textiles',
    img: IMAGES.fabricSwatches,
    tag: 'Curated Material Library',
    caption: 'Organic cotton, linen & technical weaves',
    alt: 'Organic cotton, linen and wool textile swatches',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  img: string;
  deliverables: string[];
  sla: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sourcing',
    title: 'Garment Sourcing',
    shortDesc: 'Strategic vendor matching across specialized knit, woven, denim, and outerwear facilities.',
    fullDesc:
      'We evaluate factory capacity, machinery capability, compliance status, and cost competitiveness to pair your collection with the right tier-one manufacturing facility.',
    img: IMAGES.serviceSourcing,
    deliverables: ['Audited vendor shortlists', 'Open-book FOB costing comparisons', 'MOQ & seasonal capacity reservation'],
    sla: '48-hour initial factory match',
  },
  {
    id: 'manufacturing',
    title: 'Apparel Manufacturing',
    shortDesc: 'Scalable OEM/ODM production lines balancing agile capsule quantities with high-volume runs.',
    fullDesc:
      'From boutique European capsule drops starting at 250 pieces to multi-country retail replenishment programs, we manage line allocation and production velocity.',
    img: IMAGES.serviceManufacturing,
    deliverables: ['Dedicated OEM & ODM production lines', 'Automated cutting & finishing oversight', 'Capacity scalability across hubs'],
    sla: '30–65 days bulk lead time',
  },
  {
    id: 'development',
    title: 'Product Development',
    shortDesc: 'Tech pack refinement, pattern grading, fit sessions, and multi-stage proto sampling.',
    fullDesc:
      'Our pattern engineers translate moodboards and sketches into graded European size specifications, conducting live fit refinements before bulk fabric commitment.',
    img: IMAGES.brandIntroAtelier,
    deliverables: ['Pattern CAD & European grading', 'Proto, Fit, SMS & PP sample stages', 'Wash & shrinkage tolerance validation'],
    sla: '10–14 days proto sample turnaround',
  },
  {
    id: 'quality',
    title: 'Quality Assurance',
    shortDesc: 'Inline factory audits and AQL final inspections aligned with strict European standards.',
    fullDesc:
      'On-ground QA engineers conduct 4-point fabric inspections, inline sewing audits at 20% and 60% completion, and independent AQL 2.5 final pre-shipment verification.',
    img: IMAGES.qualityInspection,
    deliverables: ['4-point fabric & GSM lab verification', 'Inline & pre-final defect audits', 'AQL 2.5 final random inspection reports'],
    sla: '100% pre-shipment sign-off',
  },
  {
    id: 'merchandising',
    title: 'Merchandising',
    shortDesc: 'Dedicated merchandisers overseeing critical-path milestones, costing, and daily factory updates.',
    fullDesc:
      'A single senior merchandiser acts as your on-the-ground extension—tracking lab dips, trim approvals, carton markings, and critical-path deadlines daily.',
    img: IMAGES.serviceMerchandising,
    deliverables: ['Single-point senior merchandiser', 'Weekly critical-path tracker updates', 'Trim, label & packaging coordination'],
    sla: '24-hour response commitment',
  },
  {
    id: 'production',
    title: 'Supply Chain Management',
    shortDesc: 'Synchronized capacity planning and transparent lead-time visibility from yarn to port.',
    fullDesc:
      'We connect raw material mills, dye houses, garment sewing floors, and consolidation hubs into one predictable production timeline with proactive risk mitigation.',
    img: IMAGES.supplyChain,
    deliverables: ['Multi-tier mill-to-garment tracking', 'Bottleneck early-warning reporting', 'Buffer capacity contingency planning'],
    sla: 'Weekly milestone visibility',
  },
  {
    id: 'fabrics',
    title: 'Fabric & Material Sourcing',
    shortDesc: 'Direct mill access for organic cottons, linen blends, technical weaves, and custom trims.',
    fullDesc:
      'Access curated fabric archives across Italy, Portugal, Turkey, and South Asia—covering GOTS organic jersey, European flax linen, selvedge denim, and recycled membranes.',
    img: IMAGES.fabricSwatches,
    deliverables: ['Pantone-matched lab-dip approvals', 'Certified organic & recycled yarns', 'Custom metalware, buttons & woven labels'],
    sla: '5–7 days lab-dip dispatch',
  },
  {
    id: 'logistics',
    title: 'Logistics Coordination',
    shortDesc: 'Export documentation, freight consolidation, and customs-ready sea and air delivery.',
    fullDesc:
      'Our export desk prepares commercial invoices, EUR.1 / GSP certificates of origin, and packing lists while coordinating air, rail, road, or ocean freight directly to your DC.',
    img: IMAGES.logisticsPort,
    deliverables: ['Customs & origin certification', 'Multi-factory freight consolidation', 'Door-to-DC shipment tracking'],
    sla: 'Full export compliance verification',
  },
];

export interface ProductCategory {
  id: string;
  title: string;
  subtitle: string;
  divisionTag: string;
  img: string;
  desc: string;
  moq: string;
  lead: string;
  fabrics: string[];
  hubs: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'knitwear',
    title: 'Knitwear',
    subtitle: 'Fine-gauge & circular knits',
    divisionTag: 'Knit & Sweater Division',
    img: IMAGES.catKnitwear,
    desc: 'Flat-knit sweaters, fine-gauge merino, organic cotton cardigans, and heavy circular jersey knits with precise linking and wash stability.',
    moq: '300–500 pcs / style',
    lead: '10–14 days',
    fabrics: ['Extra-fine Merino Wool', 'GOTS Organic Cotton', 'Cashmere & Alpaca Blends'],
    hubs: ['Porto, Portugal', 'Dhaka, Bangladesh'],
  },
  {
    id: 'woven',
    title: 'Woven Garments',
    subtitle: 'Tailored shirting & trousers',
    divisionTag: 'Tailoring & Woven Division',
    img: IMAGES.catWoven,
    desc: 'Crisp poplin shirting, tailored trousers, dresses, and structured linen-blend suiting crafted with European seam allowances.',
    moq: '300–600 pcs / style',
    lead: '12–16 days',
    fabrics: ['European Flax Linen', 'Compact Cotton Poplin', 'Tencel & Viscose Twills'],
    hubs: ['Istanbul, Turkey', 'Dhaka, Bangladesh'],
  },
  {
    id: 'denim',
    title: 'Denim',
    subtitle: 'Selvedge & low-impact washes',
    divisionTag: 'Denim & Indigo Division',
    img: IMAGES.catDenim,
    desc: 'Raw selvedge, stretch organic denim, and low-impact ozone/laser wash finishes with custom hardware and rivets.',
    moq: '400–800 pcs / wash',
    lead: '14–18 days',
    fabrics: ['Organic Ring-Spun Denim', 'Recycled Cotton Twill', 'Selvedge & Comfort Stretch'],
    hubs: ['Istanbul, Turkey', 'Dhaka, Bangladesh'],
  },
  {
    id: 'outerwear',
    title: 'Outerwear',
    subtitle: 'Trench coats & technical shells',
    divisionTag: 'Outerwear & Technical Division',
    img: IMAGES.outerwearEditorial,
    desc: 'Water-repellent trench coats, wool-blend overcoats, padded parkas, and seam-sealed technical shells.',
    moq: '250–500 pcs / style',
    lead: '14–21 days',
    fabrics: ['Bonded Cotton Gabardine', 'Recycled Ripstop Nylon', 'Italian Double-Faced Wool'],
    hubs: ['Ho Chi Minh City, Vietnam', 'Milan, Italy'],
  },
  {
    id: 'sportswear',
    title: 'Sportswear',
    subtitle: 'Performance & bonded seams',
    divisionTag: 'Performance & Technical Division',
    img: IMAGES.activewearEditorial,
    desc: 'Moisture-wicking running tops, laser-cut ventilation panels, and bonded-seam performance outerwear.',
    moq: '500 pcs / colorway',
    lead: '12–16 days',
    fabrics: ['4-Way Mechanical Stretch', 'Breathable Micro-Mesh', 'DWR Recycled Polyester'],
    hubs: ['Ho Chi Minh City, Vietnam', 'Porto, Portugal'],
  },
  {
    id: 'activewear',
    title: 'Activewear',
    subtitle: 'Seamless & studio essentials',
    divisionTag: 'Studio & Seamless Division',
    img: IMAGES.catActivewear,
    desc: 'Four-way stretch leggings, seamless studio sets, and recycled nylon compression garments.',
    moq: '500 pcs / colorway',
    lead: '12–15 days',
    fabrics: ['ECONYL Regenerated Nylon', 'Brushed Interlock', 'Seamless Ribbed Knit'],
    hubs: ['Porto, Portugal', 'Ho Chi Minh City, Vietnam'],
  },
  {
    id: 'casualwear',
    title: 'Casualwear',
    subtitle: 'Heavyweight fleece & jersey',
    divisionTag: 'Jersey & Essentials Division',
    img: IMAGES.catCasualwear,
    desc: 'Heavyweight brushed fleece hoodies, garment-dyed tees, and relaxed everyday jersey essentials.',
    moq: '300–500 pcs / style',
    lead: '10–14 days',
    fabrics: ['450gsm Loopback French Terry', 'Combed Organic Jersey', 'Pigment-Dyed Heavy Cotton'],
    hubs: ['Porto, Portugal', 'Dhaka, Bangladesh'],
  },
  {
    id: 'accessories',
    title: 'Fashion Accessories',
    subtitle: 'Scarves, headwear & totes',
    divisionTag: 'Accessories & Trims Division',
    img: IMAGES.catAccessories,
    desc: 'Woven wool scarves, structured canvas tote bags, embroidered headwear, and private-label trim packages.',
    moq: '500–1,000 pcs',
    lead: '10–14 days',
    fabrics: ['Heavyweight Organic Canvas', 'Brushed Lambswool', 'Woven Jacquard Labels'],
    hubs: ['Milan, Italy', 'Dhaka, Bangladesh'],
  },
];

export interface ProcessStage {
  step: number;
  numeral: string;
  timeframe: string;
  title: string;
  summary: string;
  deliverableTag: string;
  deliverableTitle: string;
  deliverableDesc: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 0,
    numeral: '01',
    timeframe: 'Week 1',
    title: 'Understand Your Requirements',
    summary: 'Tech packs, target FOB pricing, MOQs, and seasonal delivery windows.',
    deliverableTag: 'Stage 01 Deliverable',
    deliverableTitle: 'Requirements & Costing Matrix',
    deliverableDesc:
      'We review your tech packs, target retail price architecture, and compliance requirements to return a transparent preliminary costing and factory allocation plan within 48 hours.',
  },
  {
    step: 1,
    numeral: '02',
    timeframe: 'Weeks 1–2',
    title: 'Product Development & Sourcing',
    summary: 'Fabric sourcing, lab dips, trim development, and factory allocation.',
    deliverableTag: 'Stage 02 Deliverable',
    deliverableTitle: 'Fabric Swatches & Lab-Dip Library',
    deliverableDesc:
      'Our sourcing team curates mill-direct fabric qualities, submits Pantone-matched lab dips, and locks custom trims, buttons, and woven labels.',
  },
  {
    step: 2,
    numeral: '03',
    timeframe: 'Weeks 2–4',
    title: 'Sampling & Approval',
    summary: 'Proto, fit, salesman, and pre-production sample sign-offs.',
    deliverableTag: 'Stage 03 Deliverable',
    deliverableTitle: 'Proto, Fit & Pre-Production Sign-Off',
    deliverableDesc:
      'Every silhouette undergoes structured fit sessions with pattern grading adjustments before PP sample approval locks bulk standards.',
  },
  {
    step: 3,
    numeral: '04',
    timeframe: 'Weeks 5–9',
    title: 'Production & Quality Control',
    summary: 'Cutting, stitching, finishing, and inline QA checkpoints.',
    deliverableTag: 'Stage 04 Deliverable',
    deliverableTitle: 'Bulk Production & Inline QA Reports',
    deliverableDesc:
      'Daily floor monitoring and weekly photo/measurement reports keep stitching quality, wash consistency, and delivery schedules on track.',
  },
  {
    step: 4,
    numeral: '05',
    timeframe: 'Week 10',
    title: 'Final Inspection & Compliance',
    summary: 'AQL 2.5 final audit, packing verification, and export testing.',
    deliverableTag: 'Stage 05 Deliverable',
    deliverableTitle: 'AQL 2.5 Final Pre-Shipment Audit',
    deliverableDesc:
      'Independent final random inspection verifies garment measurements, defect tolerances, carton assortment, and barcode accuracy.',
  },
  {
    step: 5,
    numeral: '06',
    timeframe: 'Week 11+',
    title: 'Logistics & Global Delivery',
    summary: 'Freight booking, customs documentation, and port-to-warehouse tracking.',
    deliverableTag: 'Stage 06 Deliverable',
    deliverableTitle: 'Export Documentation & Freight Tracking',
    deliverableDesc:
      'Complete packing lists, certificates of origin, and coordinated sea or air freight handoff directly to your European or global warehouse.',
  },
];

export interface NetworkHub {
  id: string;
  city: string;
  region: string;
  title: string;
  desc: string;
  lead: string;
  specialties: string[];
  certifications: string[];
  cx: number;
  cy: number;
  labelY: number;
  labelXOffset?: number;
  isFlagship?: boolean;
}

export const NETWORK_HUBS: NetworkHub[] = [
  {
    id: 'london',
    city: 'London',
    region: 'UK Commercial Office',
    title: 'London, United Kingdom',
    desc: 'Client consultations, seasonal range planning, and European retail account coordination.',
    lead: 'Sampling: 7–10 days',
    specialties: ['Seasonal Range Planning', 'Account Merchandising', 'Fit Review Sessions'],
    certifications: ['ISO 9001 Process Aligned', 'UK Modern Slavery Compliant'],
    cx: 310,
    cy: 105,
    labelY: 90,
  },
  {
    id: 'porto',
    city: 'Porto',
    region: 'Nearshore Europe',
    title: 'Porto, Portugal',
    desc: 'Agile small-batch luxury jersey, organic knitwear, and rapid European replenishment.',
    lead: 'Lead time: 28–42 days',
    specialties: ['Luxury Heavyweight Jersey', 'Organic Knitwear', 'Garment-Dyed Essentials'],
    certifications: ['GOTS', 'OEKO-TEX Standard 100', 'SMETA 4-Pillar'],
    cx: 290,
    cy: 142,
    labelY: 162,
    labelXOffset: -15,
  },
  {
    id: 'milan',
    city: 'Milan',
    region: 'Design & Textile Liaison',
    title: 'Milan, Italy',
    desc: 'Mill-direct Italian wool, silk blends, and technical outerwear fabric curation.',
    lead: 'Fabric dispatch: 5–10 days',
    specialties: ['Italian Wool & Cashmere', 'Tailored Outerwear Fabrics', 'Luxury Trims'],
    certifications: ['GRS Recycled Wool', 'RWS Certified', 'OEKO-TEX'],
    cx: 362,
    cy: 128,
    labelY: 114,
  },
  {
    id: 'istanbul',
    city: 'Istanbul',
    region: 'Eurasia Fast-Turn Hub',
    title: 'Istanbul, Turkey',
    desc: 'Short-lead denim, woven shirting, and washed casualwear with direct road freight to EU.',
    lead: 'Lead time: 30–45 days',
    specialties: ['Low-Impact Denim Washes', 'Woven Shirting & Trousers', 'Fast-Turn EU Road Freight'],
    certifications: ['BSCI Amfori', 'SEDEX', 'ZDHC Wastewater'],
    cx: 425,
    cy: 152,
    labelY: 172,
  },
  {
    id: 'dhaka',
    city: 'Dhaka',
    region: 'South Asia Flagship Hub',
    title: 'Dhaka, Bangladesh',
    desc: 'High-volume knitwear, jersey basics, denim, and tailored woven production with dedicated inline QA engineers.',
    lead: 'Lead time: 45–65 days',
    specialties: ['Fine-Gauge & Heavy Knitwear', 'High-Volume Denim', 'Circular Jersey Programs'],
    certifications: ['LEED Gold/Platinum Mills', 'GOTS', 'Accord/RSC Safety', 'WRAP'],
    cx: 565,
    cy: 210,
    labelY: 192,
    isFlagship: true,
  },
  {
    id: 'vietnam',
    city: 'Ho Chi Minh',
    region: 'Southeast Asia Technical Hub',
    title: 'Ho Chi Minh City, Vietnam',
    desc: 'Technical outerwear, seam-sealed sportswear, and structured activewear manufacturing.',
    lead: 'Lead time: 50–70 days',
    specialties: ['Seam-Sealed Outerwear', 'Bonded Sportswear', 'Technical Activewear'],
    certifications: ['bluesign Partner', 'WRAP', 'HIGG FEM'],
    cx: 642,
    cy: 238,
    labelY: 258,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“NIL transformed how we manage our European knitwear and outerwear drops—clear costing, reliable fit samples, and zero surprises at port.”',
    author: 'Head of Production — Nordic Outerwear Label (Placeholder)',
    city: 'Copenhagen, Denmark',
  },
  {
    quote:
      '“Having one senior merchandiser coordinating fabric mills and AQL inspections saved our design team weeks every season.”',
    author: 'Sourcing Director — Contemporary Menswear Brand (Placeholder)',
    city: 'Amsterdam, Netherlands',
  },
  {
    quote:
      '“Their transparency on factory capacity and pre-production fit sign-offs made scaling our private-label line effortless.”',
    author: 'Founder — Independent Resortwear House (Placeholder)',
    city: 'Paris, France',
  },
];

export interface InsightArticle {
  id: string;
  category: 'Textile Knowledge' | 'Sustainable Sourcing' | 'Manufacturing Trends';
  title: string;
  readTime: string;
  date: string;
  img: string;
  alt: string;
  excerpt: string;
  body: string[];
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'tech-packs-european-fit',
    category: 'Textile Knowledge',
    title: 'Preparing Production-Ready Tech Packs for European Fit Standards',
    readTime: '5 min read',
    date: 'February 2026',
    img: IMAGES.insightsFeatured,
    alt: 'European textile moodboards and tech packs',
    excerpt:
      'How structured POM tolerances, graded measurement sheets, and seam-allowance standards cut sample iterations in half.',
    body: [
      'Before a proto sample enters the sewing floor, ambiguity in the tech pack is the single greatest driver of delayed seasonal launches. European apparel buyers typically operate within tighter tolerance bands (+/- 0.5 cm on critical chest and shoulder POMs) than mass-market baselines.',
      'At NIL, our pattern engineers audit incoming tech packs within 48 hours—mapping stitch-per-inch density, interlining weight, and shrinkage allowances prior to cutting the first proto sample.',
      'By locking Bill of Materials (BOM) substitutions and Pantone TPX references before salesman sampling, brands eliminate costly late-stage lab-dip rejections and maintain reliable FOB margin targets.',
    ],
  },
  {
    id: 'traceable-organic-cotton',
    category: 'Sustainable Sourcing',
    title: 'Traceable Organic Cotton & Low-Impact Dyeing Workflows',
    readTime: '6 min read',
    date: 'January 2026',
    img: IMAGES.sustainabilityLab,
    alt: 'Natural linen and organic cotton testing',
    excerpt:
      'Navigating GOTS transaction certificates, closed-loop water recycling, and EU Digital Product Passport readiness.',
    body: [
      'European retail regulations increasingly demand verifiable chain-of-custody documentation from ginning and spinning mill through wet processing and final garment assembly.',
      'Our sustainability compliance desk validates scope certificates and transaction certificates (TCs) at the batch level—ensuring GOTS organic cotton and GRS recycled polyester claims hold up to third-party audits.',
      'In denim and piece-dyed knitwear, pairing ozone finishing with closed-loop effluent treatment cuts freshwater consumption by up to 65% while preserving consistent shade continuity across bulk dye lots.',
    ],
  },
  {
    id: 'nearshore-vs-asian-scale',
    category: 'Manufacturing Trends',
    title: 'Balancing Nearshore European Speed with Asian Scale',
    readTime: '4 min read',
    date: 'December 2025',
    img: IMAGES.officeEurope,
    alt: 'European showroom sourcing briefing',
    excerpt:
      'Designing a dual-hub sourcing architecture that pairs Porto & Istanbul agility with Dhaka & Ho Chi Minh capacity.',
    body: [
      'Leading European fashion labels rarely rely on a single manufacturing geography. Instead, resilient sourcing calendars combine nearshore European hubs for rapid test-and-repeat capsules with high-capacity Asian facilities for core seasonal volume.',
      'Using Porto or Istanbul for 4-week replenishment drops allows merchandising teams to react to sell-through data in-season, while pre-booked lines in Dhaka and Ho Chi Minh City protect gross margins on high-unit core styles.',
      'NIL coordinates unified fabric nominations across both tiers so colorway continuity and hand-feel remain identical regardless of assembly hub.',
    ],
  },
];
