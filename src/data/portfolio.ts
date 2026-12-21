export type Category = 'All' | 'Commercial' | 'Event Recap' | 'AI Video' | 'Reels/TikTok';

export interface CaseStudy {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  role: string;
  deliverables: string;
  tools: string[];
  ratio: '16:9' | '9:16';
  thumbnail: string;
  videoUrl?: string;
  externalUrl?: string;
}

export const WHATSAPP_NUMBER = '6281296986101';
export const CONTACT_EMAIL = 'rizkydnm28@gmail.com';
export const BEHANCE_PROFILE_URL = 'https://www.behance.net/rizkydnm';

export const BEHANCE_RSS_ENDPOINT =
  'https://api.rss2json.com/v1/api.json?rss_url=' +
  encodeURIComponent('https://www.behance.net/feeds/user?username=rizkydnm');

export const HASH_TO_FILTER: Record<string, Category> = {
  '#all': 'All',
  '#ads': 'Commercial',
  '#events': 'Event Recap',
  '#ai-video': 'AI Video',
  '#retention': 'Reels/TikTok',
};

export const FILTER_TO_HASH: Record<Category, string> = {
  All: '#all',
  Commercial: '#ads',
  'Event Recap': '#events',
  'AI Video': '#ai-video',
  'Reels/TikTok': '#retention',
};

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

export const EXPERIENCE_ITEMS = [
  {
    company: 'Djarum',
    role: 'Social Media Specialist (KOL Content)',
    period: '2026 – Present',
  },
  {
    company: 'Flimgroup (Flimty)',
    role: 'Video Editor',
    period: '2024 – Present',
  },
  {
    company: 'Ant Tour and Travel',
    role: 'Video Editor',
    period: '2022 – 2023',
  },
  {
    company: 'Kementerian Pariwisata',
    role: 'Video Editor',
    period: '2018 – 2019',
  },
];

export const TOOLKIT_ITEMS = [
  { name: 'Premiere Pro', icon: '/logos/tools/premiere.svg' },
  { name: 'After Effects', icon: '/logos/tools/aftereffects.svg' },
  { name: 'DaVinci Resolve', icon: '/logos/tools/davinci.png' },
  { name: 'CapCut', icon: '/logos/tools/capcut.svg' },
  { name: 'Remotion', icon: '/logos/tools/remotion.png' },
  { name: 'HyperFrames', icon: '/logos/tools/hyperframes.svg' },
  { name: 'Photoshop', icon: '/logos/tools/photoshop.svg' },
  { name: 'Claude', icon: '/logos/tools/claude.svg' },
  { name: 'Gemini', icon: '/logos/tools/gemini.svg' },
  { name: 'Antigravity', icon: '/logos/tools/antigravity.svg' },
  { name: 'Google AI Studio', icon: '/logos/tools/aistudio.svg' },
  { name: 'Google Veo', icon: '/logos/tools/veo.svg' },
];

export const CURATED_WORKS: CaseStudy[] = [
  {
    id: 'ai-podcast-commercial-medical-3d',
    title: 'AI Podcast Commercial & Medical 3D B-Roll',
    category: 'AI Video',
    role: 'AI Video • Veo & 3D B-Roll',
    deliverables: 'AI Podcast Spot + 3D Medical B-Roll',
    tools: ['Google Veo', 'AI Studio', 'After Effects'],
    ratio: '9:16',
    thumbnail: '/cases/ai-podcast-commercial-medical-3d-b-roll.jpg',
    externalUrl: 'https://www.behance.net/gallery/259296265/AI-Podcast-Commercial-Medical-3D-B-Roll',
  },
  {
    id: 'vertical-app-launch-promo',
    title: 'Vertical App Launch Promo & Dark UI Motion Graphics',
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
    category: 'AI Video',
    role: 'Programmatic Motion • UI Teaser',
    deliverables: 'App Launch Teaser + Kinetic UI Motion',
    tools: ['After Effects', 'HyperFrames', 'Premiere Pro'],
    ratio: '16:9',
    thumbnail: '/cases/myflimty-app-launch-teaser-ui-motion-graphics.png',
    externalUrl: 'https://www.behance.net/gallery/259278505/MyFlimty-App-Launch-Teaser-UI-Motion-Graphics',
  },
  {
    id: 'expert-podcast-explainer',
    title: 'Expert Podcast Explainer & Product Commercial',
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
    category: 'Commercial',
    role: 'Commercial • Lead Editor',
    deliverables: 'Campaign Master + Social Variations',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/flimty-family-edu-commercial-campaign.png',
    externalUrl: 'https://www.behance.net/gallery/252127055/Flimty-Family-Edu-Commercial-Campaign',
  },
  {
    id: 'stevibe-digital-ad',
    title: 'Stevibe Digital Ad: Office Coffee Routine Reimagined',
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
    category: 'Event Recap',
    role: 'Event Recap • Afterparty Film',
    deliverables: 'High-Energy Aftermovie + Crowd SFX',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/setujuan-reggae-berpesta-official-afterparty-fil.png',
    externalUrl: 'https://www.behance.net/gallery/249829219/Setujuan-Reggae-Berpesta-Official-Afterparty-Film',
  },
  {
    id: 'flimty-met-gala',
    title: 'Flimty Met Gala — Integrated Brand Activation',
    category: 'Event Recap',
    role: 'Event Recap • Brand Activation',
    deliverables: 'Event Highlight + Same-Day Reels',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/cases/flimty-met-gala-integrated-brand-activation.jpg',
    externalUrl: 'https://www.behance.net/gallery/244114193/Flimty-Met-Gala-Integrated-Brand-Activation',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How do revisions work?',
    a: 'Every project includes 2–3 structured revision rounds across rough cut, pacing, and final color/motion polish.',
  },
  {
    q: 'What is the payment & DP flow?',
    a: '50% deposit upfront to lock production dates, and 50% upon final master approval. Accepted via bank transfer, Wise, or Payoneer.',
  },
  {
    q: 'How do you handle raw footage?',
    a: 'Send raw clips via Google Drive or Frame.io with your brief and references—ready for offline edit, motion polish, and color grade.',
  },
  {
    q: 'What is the typical turnaround?',
    a: 'Short-form reels take 2–3 business days. Commercials, event recaps, and AI/motion projects take 3–7 business days.',
  },
];

export const BUDGET_OPTIONS = [
  'Under $300',
  '$300 – $800',
  '$800 – $1,500+',
  'Retainer / Custom',
];

export function decodeHtmlEntities(str: string): string {
  let result = str || '';
  if (typeof document === 'undefined') return result;
  const textarea = document.createElement('textarea');
  for (let i = 0; i < 3; i++) {
    textarea.innerHTML = result;
    const decoded = textarea.value;
    if (decoded === result) break;
    result = decoded;
  }
  return result.replace(/\s+\?\s+/g, ' — ').replace(/\uFFFD/g, ' — ');
}

interface BehanceRssItem {
  guid?: string;
  title?: string;
  pubDate?: string;
  link?: string;
  thumbnail?: string;
  enclosure?: { link?: string };
  description?: string;
  content?: string;
  categories?: string[];
}

export function mapBehanceItem(item: BehanceRssItem, index: number): CaseStudy {
  const text = `${item.title || ''} ${(item.categories || []).join(' ')} ${item.description || ''}`.toLowerCase();
  let category: Exclude<Category, 'All'> = 'Commercial';
  if (/\bai\b/.test(text) || ['avatar', 'veo', 'generative', 'hedra', 'remotion', 'motion'].some((kw) => text.includes(kw))) {
    category = 'AI Video';
  } else if (['event', 'recap', 'fest', 'aftermovie', 'afterparty', 'gala', 'tenis'].some((kw) => text.includes(kw))) {
    category = 'Event Recap';
  } else if (['reel', 'tiktok', 'vertical', '9:16', 'retention'].some((kw) => text.includes(kw))) {
    category = 'Reels/TikTok';
  }

  let dateLabel = 'Behance';
  if (item.pubDate) {
    const d = new Date(item.pubDate.replace(' ', 'T'));
    if (!Number.isNaN(d.getTime())) {
      dateLabel = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }
  }

  let thumb = '/assets/case-ads.webp';
  if (item.thumbnail?.startsWith('http')) thumb = item.thumbnail;
  else if (item.enclosure?.link?.startsWith('http')) thumb = item.enclosure.link;
  else {
    const match = (item.description || item.content || '').match(/<img[^>]+src=["']([^"']+)["']/i);
    if (match?.[1]) thumb = match[1];
  }

  return {
    id: item.guid || `behance-${index}`,
    title: decodeHtmlEntities(item.title || '') || 'Untitled Project',
    category,
    role: `${category} • ${dateLabel}`,
    deliverables: 'Full Case Study on Behance',
    tools: Array.isArray(item.categories) && item.categories.length > 0
      ? item.categories.slice(0, 3).map((t) => decodeHtmlEntities(t))
      : ['Behance', dateLabel],
    ratio: category === 'Reels/TikTok' ? '9:16' : '16:9',
    thumbnail: thumb,
    externalUrl: item.link || BEHANCE_PROFILE_URL,
  };
}
