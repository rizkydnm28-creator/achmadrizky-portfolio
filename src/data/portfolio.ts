export type Category = 'All' | 'Commercial' | 'Event Recap' | 'AI Video' | 'Reels/TikTok';

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: Exclude<Category, 'All'>;
  role: string;
  deliverables: string;
  tools: string[];
  ratio: '16:9' | '9:16';
  thumbnail: string;
  videoUrl?: string;
  externalUrl: string;
  featured?: boolean;
}

export const WHATSAPP_NUMBER = '6281296986101';
export const CONTACT_EMAIL = 'rizkydnm28@gmail.com';
export const BEHANCE_PROFILE_URL = 'https://www.behance.net/rizkydnm';
export const INSTAGRAM_URL = 'https://www.instagram.com/rizkydenim_?knvt=Y2hhbWg2Z3I4bnly';

export const CATEGORIES: Category[] = [
  'All',
  'Commercial',
  'Event Recap',
  'AI Video',
  'Reels/TikTok',
];

export const CLIENT_LOGOS = [
  { src: '/logos/flimgroup.png', alt: 'Flimgroup / Flimty', tall: false },
  { src: '/logos/djarum.png', alt: 'Djarum', tall: false },
  { src: '/logos/vindes.png', alt: 'Vindes', tall: false },
  { src: '/logos/persija.png', alt: 'Persija Jakarta', tall: true },
  { src: '/logos/garudamiles.svg', alt: 'GarudaMiles', tall: false },
  { src: '/logos/roseallday.png', alt: 'Rosé All Day Cosmetics', tall: false },
  { src: '/logos/pln.svg', alt: 'PLN', tall: true },
  { src: '/logos/cariva.png', alt: 'CARIVA', tall: true },
];

export const SELECTED_WORKS: CaseStudy[] = [
  {
    id: 'ai-podcast-commercial-medical-3d',
    title: 'AI Podcast Commercial & Medical 3D B-Roll',
    client: 'Flimgroup',
    category: 'AI Video',
    role: 'AI Video • Veo & 3D B-Roll',
    deliverables: 'AI Podcast Spot + 3D Medical B-Roll',
    tools: ['Google Veo', 'Google AI Studio', 'After Effects'],
    ratio: '9:16',
    thumbnail: '/cases/ai-podcast-commercial-medical-3d-b-roll.jpg',
    videoUrl: '/assets/preview-ai.mp4',
    externalUrl: 'https://www.behance.net/gallery/259296265/AI-Podcast-Commercial-Medical-3D-B-Roll',
    featured: true,
  },
  {
    id: 'vertical-app-launch-promo',
    title: 'Vertical App Launch Promo & Dark UI Motion Graphics',
    client: 'MyFlimty',
    category: 'Reels/TikTok',
    role: 'Motion & Vertical Promo',
    deliverables: '9:16 App Launch Promo + Dark UI Motion',
    tools: ['After Effects', 'Remotion', 'Premiere Pro'],
    ratio: '9:16',
    thumbnail: '/cases/vertical-app-launch-promo-dark-ui-motion-graphic.png',
    externalUrl: 'https://www.behance.net/gallery/259278559/Vertical-App-Launch-Promo-Dark-UI-Motion-Graphics',
  },
  {
    id: 'myflimty-app-launch-teaser',
    title: 'MyFlimty — App Launch Teaser & UI Motion Graphics',
    client: 'MyFlimty',
    category: 'AI Video',
    role: 'Programmatic Motion • UI Teaser',
    deliverables: 'App Launch Teaser + Kinetic UI Motion',
    tools: ['After Effects', 'HyperFrames', 'Premiere Pro'],
    ratio: '16:9',
    thumbnail: '/cases/myflimty-app-launch-teaser-ui-motion-graphics.png',
    videoUrl: '/assets/preview-motion.mp4',
    externalUrl: 'https://www.behance.net/gallery/259278505/MyFlimty-App-Launch-Teaser-UI-Motion-Graphics',
  },
  {
    id: 'expert-podcast-explainer',
    title: 'Expert Podcast Explainer & Product Commercial',
    client: 'Flimgroup',
    category: 'Commercial',
    role: 'Commercial • Editorial & Sound',
    deliverables: 'Podcast Explainer + Product Integration',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    ratio: '16:9',
    thumbnail: '/cases/expert-podcast-explainer-product-commercial.png',
    externalUrl: 'https://www.behance.net/gallery/259278363/Expert-Podcast-Explainer-Product-Commercial',
  },
  {
    id: 'educational-talking-head',
    title: 'Educational Talking-Head & Motion Graphics',
    client: 'Flimgroup',
    category: 'Reels/TikTok',
    role: 'Retention Edit • Talking-Head',
    deliverables: 'Paced Talking-Head + Motion Overlays',
    tools: ['Premiere Pro', 'After Effects', 'CapCut'],
    ratio: '9:16',
    thumbnail: '/cases/educational-talking-head-motion-graphics.png',
    externalUrl: 'https://www.behance.net/gallery/259278287/Educational-Talking-Head-Motion-Graphics',
  },
  {
    id: 'flimrice-dance-challenge',
    title: 'Flimrice Dance Challenge — C-Drama Parody Commercial',
    client: 'Flimrice',
    category: 'Commercial',
    role: 'Commercial • Brand Campaign',
    deliverables: 'Parody Commercial + Social Cutdowns',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    ratio: '9:16',
    thumbnail: '/cases/flimrice-dance-challenge-c-drama-parody-commerci.png',
    externalUrl: 'https://www.behance.net/gallery/259278159/Flimrice-Dance-Challenge-C-Drama-Parody-Commercial',
  },
  {
    id: 'flimty-family-edu-commercial',
    title: 'Flimty Family Edu-Commercial Campaign',
    client: 'Flimty',
    category: 'Commercial',
    role: 'Commercial • Lead Editor',
    deliverables: 'Campaign Master + Social Variations',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/flimty-family-edu-commercial-campaign.png',
    videoUrl: '/assets/preview-commercial.mp4',
    externalUrl: 'https://www.behance.net/gallery/252127055/Flimty-Family-Edu-Commercial-Campaign',
  },
  {
    id: 'stevibe-digital-ad',
    title: 'Stevibe Digital Ad: Office Coffee Routine Reimagined',
    client: 'Stevibe',
    category: 'Commercial',
    role: 'Commercial • Digital Ad',
    deliverables: 'Paid Social Ad + Color Grade',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    ratio: '9:16',
    thumbnail: '/cases/stevibe-digital-ad-office-coffee-routine-reimagi.jpg',
    externalUrl: 'https://www.behance.net/gallery/252126669/Stevibe-Digital-Ad-Office-Coffee-Routine-Reimagined',
  },
  {
    id: 'setujuan-reggae-berpesta',
    title: 'Setujuan Reggae Berpesta — Official Afterparty Film',
    client: 'Setujuan',
    category: 'Event Recap',
    role: 'Event Recap • Afterparty Film',
    deliverables: 'High-Energy Aftermovie + Crowd SFX',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/setujuan-reggae-berpesta-official-afterparty-fil.png',
    videoUrl: '/assets/preview-event.mp4',
    externalUrl: 'https://www.behance.net/gallery/249829219/Setujuan-Reggae-Berpesta-Official-Afterparty-Film',
  },
  {
    id: 'flimty-met-gala',
    title: 'Flimty Met Gala — Integrated Brand Activation',
    client: 'Flimty',
    category: 'Event Recap',
    role: 'Event Recap • Brand Activation',
    deliverables: 'Event Highlight + Same-Day Reels',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/flimty-met-gala-integrated-brand-activation.jpg',
    externalUrl: 'https://www.behance.net/gallery/244114193/Flimty-Met-Gala-Integrated-Brand-Activation',
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  brands: string;
  logo?: string;
  bullets: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2026 - Present',
    role: 'Social Media Specialist (KOL Content)',
    company: 'Djarum',
    brands: 'Djarum Black Matcha & Teen Mild Cool Berry',
    logo: '/logos/djarum.png',
    bullets: [
      'Manage KOL content from brief to publishing, including review and approval.',
      'Work with KOLs and creators to keep content on brand and in line with campaign goals.',
      'Review KOL content (visuals, caption, tone) and give feedback before it goes live.',
      'Track content performance (reach, views, engagement) and suggest improvements.',
    ],
  },
  {
    period: '2024 - Present',
    role: 'Video Editor',
    company: 'Flimgroup (Flimty)',
    brands: 'Flimty · Flimrice · Stevibe · Flimtrack · Flimnoodle',
    logo: '/logos/flimgroup.png',
    bullets: [
      'Edit commercial videos, UGC-style ads, and short-form content (Reels, TikTok, YouTube Shorts) using Premiere Pro, After Effects, DaVinci Resolve, and CapCut.',
      'Create AI video and AI avatar (lip-sync) content for commercial projects.',
      'Build motion templates and animations with After Effects, Remotion, and HyperFrames, using Claude and Gemini to help write the code.',
      'Deliver each project in 16:9 and 9:16, usually within 2–3 days for short-form content.',
      'Color grade, mix audio, and add voiceover, music, and sound effects.',
      'Work with directors, producers, and graphic designers on commercial and event projects.',
    ],
  },
  {
    period: '2022 - 2023',
    role: 'Video Editor',
    company: 'Ant Tour and Travel',
    brands: 'Travel & Promo Campaigns',
    bullets: [
      'Edited travel and promo videos using footage, graphics, effects, voiceover, and music.',
      'Kept videos consistent with brand guidelines and delivered projects on deadline.',
    ],
  },
  {
    period: '2018 - 2019',
    role: 'Video Editor',
    company: 'Kementerian Pariwisata',
    brands: 'Tourism & Cultural Media',
    bullets: [
      'Cut, trimmed, and sequenced footage into finished videos with graphics, effects, and music.',
      'Delivered projects on time and followed brand guidelines.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Video Editing',
    items: ['Adobe Premiere Pro', 'Adobe After Effects', 'DaVinci Resolve', 'CapCut', 'Adobe Photoshop'],
  },
  {
    label: 'Motion Graphics',
    items: ['After Effects', 'Remotion', 'HyperFrames'],
  },
  {
    label: 'AI Tools',
    items: ['Claude', 'Gemini', 'Google Antigravity', 'Google AI Studio', 'Google Veo', 'AI Avatar & Lip-sync tools'],
  },
  {
    label: 'Production & Content',
    items: ['Color Grading', 'Sound Design', 'Voiceover', 'Short-form Video', 'UGC Ads', 'KOL Management', 'Performance Reporting'],
  },
];

export const ORBIT_OUTER_TOOLS = [
  { name: 'Adobe Premiere Pro', icon: '/logos/tools/premiere.svg' },
  { name: 'After Effects', icon: '/logos/tools/aftereffects.svg' },
  { name: 'DaVinci Resolve', icon: '/logos/tools/davinci.png' },
  { name: 'CapCut', icon: '/logos/tools/capcut.svg' },
  { name: 'Remotion', icon: '/logos/tools/remotion.png' },
  { name: 'HyperFrames', icon: '/logos/tools/hyperframes.svg' },
  { name: 'Envato Elements', icon: '/logos/tools/envato.svg' },
  { name: 'Photoshop', icon: '/logos/tools/photoshop.svg' },
];

export const ORBIT_INNER_TOOLS = [
  { name: 'Google Antigravity', icon: '/logos/tools/antigravity.svg' },
  { name: 'Google AI Studio', icon: '/logos/tools/aistudio.svg' },
  { name: 'Google Veo', icon: '/logos/tools/veo.svg' },
  { name: 'Gemini', icon: '/logos/tools/gemini.svg' },
  { name: 'Claude', icon: '/logos/tools/claude.svg' },
];

export interface MapPin {
  id: string;
  brand: string;
  logo: string;
  location: string;
  project: string;
  x: number; // percentage on world map SVG
  y: number;
}

export const WORLD_MAP_PINS: MapPin[] = [
  {
    id: 'flimgroup-pin',
    brand: 'Flimgroup (Flimty)',
    logo: '/logos/flimgroup.png',
    location: 'Jakarta, Indonesia',
    project: 'Full-time commercial ads, Flimrice, Stevibe & MyFlimty app launch motion.',
    x: 78,
    y: 59,
  },
  {
    id: 'djarum-pin',
    brand: 'Djarum (KOL Campaign)',
    logo: '/logos/djarum.png',
    location: 'Central Java & Jakarta, ID',
    project: 'Remote Social Media Specialist for Black Matcha & Teen Mild Cool Berry.',
    x: 80.5,
    y: 61,
  },
  {
    id: 'vindes-pin',
    brand: 'Vindes (Tiba-Tiba Tenis)',
    logo: '/logos/vindes.png',
    location: 'South Tangerang, ID',
    project: 'Event documentation, BTS reels & high-energy highlight editing.',
    x: 75.5,
    y: 60.5,
  },
  {
    id: 'pln-pin',
    brand: 'PLN Indonesia',
    logo: '/logos/pln.svg',
    location: 'Indonesia Nationwide',
    project: 'Corporate campaign storytelling & clean motion graphics.',
    x: 82,
    y: 57,
  },
  {
    id: 'garuda-pin',
    brand: 'GarudaMiles x Kitabisa',
    logo: '/logos/garudamiles.svg',
    location: 'APAC & Global Routes',
    project: 'Loyalty & social impact campaign editing for regional audiences.',
    x: 85,
    y: 48,
  },
  {
    id: 'rose-pin',
    brand: 'Rosé All Day Cosmetics',
    logo: '/logos/roseallday.png',
    location: 'Southeast Asia',
    project: 'Beauty commercial spots, color grading & paid social cutdowns.',
    x: 73,
    y: 55,
  },
  {
    id: 'cariva-pin',
    brand: 'CARIVA Indonesia',
    logo: '/logos/cariva.png',
    location: 'Jakarta, Indonesia',
    project: 'Wellness product UGC ads & retention-focused TikTok/Reels.',
    x: 77,
    y: 63.5,
  },
  {
    id: 'persija-pin',
    brand: 'Persija Jakarta',
    logo: '/logos/persija.png',
    location: 'Jakarta, Indonesia',
    project: 'Matchday energy edits, stadium atmosphere & club social visuals.',
    x: 74,
    y: 58,
  },
];
