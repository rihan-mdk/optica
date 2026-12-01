import type { EliasBook, EliasLetter, EliasNavItem, EliasSocialLink } from '@/components/ui/elias-author-hero'

export interface EyewearProduct {
  id: string
  name: string
  collection: 'optical' | 'sunglasses' | 'titanium' | 'acetate'
  tagline: string
  price: number
  material: string
  weight: string
  dimensions: string
  colors: { name: string; hex: string; bgClass: string }[]
  image: string
  description: string
  badge?: string
}

export const OPTICA_NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] } = {
  left: [
    { label: 'Collections', href: '#collections', active: true },
    { label: 'Customizer', href: '#customizer' }
  ],
  right: [
    { label: 'The Craft', href: '#craft' },
    { label: 'Book Exam', href: '#booking' }
  ]
}

export const OPTICA_BOOKS: EliasBook[] = [
  {
    label: 'LOOKBOOK VOL. I',
    title: 'The Titanium Series',
    coverLines: ['TITANIUM', 'PRECISION', 'SABAE 01'],
    topics: ['Beta-Titanium', 'Featherweight', 'Japan'],
    art: 'sunrise',
    colors: { cover: '#1a1816', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'CHAPTER 01',
    chapterTitle: 'Zero-Weight Gravity',
    text: 'Forged in Fukui Prefecture with 0.02mm mechanical tolerance. Monoblock beta-titanium temples engineered to rest weightlessly on human facial contours without pressure points.'
  },
  {
    label: 'LOOKBOOK VOL. II',
    title: 'Mazzucchelli 1984',
    coverLines: ['ORGANIC', 'ACETATE', 'MAZZUCCHELLI'],
    topics: ['Cotton Acetate', 'Hand-Buffed', 'Italy'],
    art: 'lamp',
    colors: { cover: '#2b231d', type: '#f6f4f0', spine: '#df8242' },
    chapter: 'CHAPTER 02',
    chapterTitle: 'The Tactile Depth',
    text: 'Natural cellulose derived from organic cotton flower lint. Aged for twelve months in controlled humidity before five-axis architectural sculpting and hand-polishing with pumice.'
  },
  {
    label: 'LOOKBOOK VOL. III',
    title: 'Zeiss Optical Surfaces',
    coverLines: ['CRYSTAL', 'WAVEFRONT', 'DIAMOND'],
    topics: ['9-Layer AR', 'Blue-Shield', 'UV400'],
    art: 'path',
    colors: { cover: '#152126', type: '#f6f4f0', spine: '#5297ab' },
    chapter: 'CHAPTER 03',
    chapterTitle: 'Chromatic Fidelity',
    text: 'Individual wavefront-mapped optical glass tailored to ocular focal depth. 9-layer interior anti-reflective coating reduces digital strain while preserving genuine light perception.'
  },
  {
    label: 'LOOKBOOK VOL. IV',
    title: 'Architectural Sun',
    coverLines: ['GEOMETRIC', 'SHADOWS', 'SUMMER ED.'],
    topics: ['Polarized', 'Double Bridge', 'Gold Accent'],
    art: 'days',
    colors: { cover: '#231e1c', type: '#f6f4f0', spine: '#d85d38' },
    chapter: 'CHAPTER 04',
    chapterTitle: 'The Pure Spectrum',
    text: 'Sculptural aviators and sharp hexagonal silhouettes fitted with high-contrast polarized mineral glass. Designed for Mediterranean glare and city reflections.'
  }
]

export const OPTICA_LETTER: EliasLetter = {
  eyebrow: 'OPTICA BESPOKE PRESCRIPTION & OCULAR RECORD',
  greeting: 'Dear Observer,',
  stamp: 'CERTIFIED OPTICIAN',
  postmark: 'MILAN - TOKYO',
  seal: 'O',
  sealing: 'Sealing Ocular Examination',
  counter: 'Folio',
  messages: [
    'Vision is not merely physical correction; it is how you encounter the architecture of light and human presence.',
    'Each frame in our atelier is tailored to your pupillary distance, vertex distance, and pantoscopic tilt.',
    'Milled with surgical precision from Japanese beta-titanium and fitted with multi-coated Zeiss optical surfaces.',
    'Enjoy lifetime complimentary adjustment, ultrasonic deep-cleansing, and lens tune-ups at all global boutiques.'
  ]
}

export const OPTICA_SOCIAL_LINKS: EliasSocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Boutiques', href: '#stores' },
  { label: 'Virtual Try-On', href: '#tryon' },
  { label: 'Book Exam', href: '#booking' }
]

export const EYEWEAR_COLLECTION: EyewearProduct[] = [
  {
    id: 'opt-01',
    name: 'The Architect 01',
    collection: 'titanium',
    tagline: 'Minimalist Monoblock Hexagon',
    price: 480,
    material: 'Grade-5 Japanese Titanium',
    weight: '14.2 grams',
    dimensions: '49 [] 20 — 145mm',
    colors: [
      { name: 'Brushed Charcoal', hex: '#262626', bgClass: 'bg-neutral-800' },
      { name: 'Raw Silver', hex: '#d1d5db', bgClass: 'bg-neutral-300' },
      { name: 'Champagne Gold', hex: '#d4af37', bgClass: 'bg-amber-300' }
    ],
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=800&q=80',
    description: 'A pure geometric octagon sculpted from a single ribbon of Japanese beta-titanium. Zero soldering on the front chassis.',
    badge: 'Iconic Design'
  },
  {
    id: 'opt-02',
    name: 'Sabae Minimalist Round',
    collection: 'optical',
    tagline: 'Panto Silhouette with Keyhole Bridge',
    price: 440,
    material: 'Mazzucchelli Acetate & Beta-Titanium',
    weight: '16.8 grams',
    dimensions: '47 [] 21 — 142mm',
    colors: [
      { name: 'Tokyo Tortoise', hex: '#854d0e', bgClass: 'bg-amber-800' },
      { name: 'Deep Obsidian', hex: '#0a0a0a', bgClass: 'bg-neutral-950' },
      { name: 'Crystal Champagne', hex: '#fef08a', bgClass: 'bg-amber-100' }
    ],
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    description: 'Inspired by 1930s intellectual circles. Slender vintage acetate rim wrapped over featherweight titanium core wire.',
    badge: 'Best Seller'
  },
  {
    id: 'opt-03',
    name: 'Ventoux Aviator Sun',
    collection: 'sunglasses',
    tagline: 'Double-Bridge Navigational Silhouette',
    price: 520,
    material: 'Titanium & Mineral Polarized Glass',
    weight: '21.0 grams',
    dimensions: '54 [] 17 — 148mm',
    colors: [
      { name: 'Matte Gold / Forest Green', hex: '#14532d', bgClass: 'bg-emerald-900' },
      { name: 'Gunmetal / Smoke Grey', hex: '#4b5563', bgClass: 'bg-neutral-600' },
      { name: 'Rose Gold / Amber Gradient', hex: '#b45309', bgClass: 'bg-amber-700' }
    ],
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    description: 'Precision angled double-brow bar with screwless cylinder hinges. Lenses treated with oleophobic and hydrophobic nano-coatings.',
    badge: 'New Release'
  },
  {
    id: 'opt-04',
    name: 'Mazzucchelli Bold Square',
    collection: 'acetate',
    tagline: 'Architectural 8mm Sculpted Acetate',
    price: 490,
    material: 'Block Italian Cellulose Acetate',
    weight: '24.5 grams',
    dimensions: '51 [] 19 — 145mm',
    colors: [
      { name: 'Havana Fade', hex: '#78350f', bgClass: 'bg-amber-900' },
      { name: 'Smoked Quartz', hex: '#64748b', bgClass: 'bg-slate-500' },
      { name: 'Piano Black', hex: '#171717', bgClass: 'bg-neutral-900' }
    ],
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80',
    description: '8mm thick raw Italian acetate sculpted with chamfered bevels that catch ambient light with dramatic architectural contrast.',
    badge: 'Limited Run'
  },
  {
    id: 'opt-05',
    name: 'Kyoto Rimless Geometric',
    collection: 'titanium',
    tagline: 'Three-Piece Tension Mounted Frame',
    price: 560,
    material: 'Aerospace Japanese Titanium',
    weight: '9.8 grams',
    dimensions: '50 [] 19 — 140mm',
    colors: [
      { name: 'Natural Titanium', hex: '#9ca3af', bgClass: 'bg-neutral-400' },
      { name: '18k Pale Gold', hex: '#fde047', bgClass: 'bg-yellow-300' },
      { name: 'Midnight Blue', hex: '#1e3a8a', bgClass: 'bg-blue-900' }
    ],
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80',
    description: 'Our lightest silhouette ever created. At under 10 grams, it floats upon the bridge with zero visual obstruction.'
  },
  {
    id: 'opt-06',
    name: 'Komorebi Cat-Eye Sun',
    collection: 'sunglasses',
    tagline: 'Elevated Sculptural Contour',
    price: 470,
    material: 'Mazzucchelli M49 Bio-Acetate',
    weight: '20.5 grams',
    dimensions: '52 [] 18 — 142mm',
    colors: [
      { name: 'Milky Olive', hex: '#3f6212', bgClass: 'bg-lime-900' },
      { name: 'Warm Amber', hex: '#d97706', bgClass: 'bg-amber-600' },
      { name: 'Gloss Obsidian', hex: '#171717', bgClass: 'bg-neutral-900' }
    ],
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=80',
    description: 'Gentle upward wing angles designed to flatter high cheekbones and soften jawline contours with timeless presence.'
  }
]

export const BOUTIQUES = [
  {
    city: 'Milan',
    district: 'Quadrilatero della Moda',
    address: 'Via Montenapoleone 18, 20121 Milano',
    hours: 'Mon – Sat: 10:00 – 19:30',
    phone: '+39 02 7600 4821',
    suites: '2 Private Wavefront Examination Rooms'
  },
  {
    city: 'Tokyo',
    district: 'Ginza Namiki-dori',
    address: '6-7-19 Ginza, Chuo-ku, Tokyo 104-0061',
    hours: 'Daily: 11:00 – 20:00',
    phone: '+81 3 5537 8190',
    suites: 'Bespoke Titanium Atelier & Fitting Suite'
  },
  {
    city: 'New York',
    district: 'SoHo Historic District',
    address: '112 Mercer Street, New York, NY 10012',
    hours: 'Mon – Sun: 11:00 – 19:00',
    phone: '+1 (212) 941-8840',
    suites: 'Optometric Diagnostic Lab & VIP Styling'
  },
  {
    city: 'London',
    district: 'Mayfair',
    address: '24 Mount Street, London W1K 2RR',
    hours: 'Mon – Sat: 10:00 – 18:30',
    phone: '+44 20 7499 1984',
    suites: 'Heritage Archive & Bespoke Fitting Lounge'
  }
]
