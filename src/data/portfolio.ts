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
    id: 'flimeal-rose-all-day',
    title: 'Flimeal x Rosé All Day Commercial',
    category: 'Commercial',
    role: 'Commercial • Color & Motion',
    deliverables: '16:9 Master + 9:16 Hook Variations',
    tools: ['DaVinci Resolve', 'After Effects'],
    ratio: '16:9',
    thumbnail: '/assets/preview-commercial.webp',
    videoUrl: '/assets/preview-commercial.mp4',
  },
  {
    id: 'tiba-tiba-tenis',
    title: 'Tiba-Tiba Tenis by Vindes',
    category: 'Event Recap',
    role: 'Event Recap • Highlight Edit',
    deliverables: 'High-Energy Highlight Cut + Sound Design',
    tools: ['Premiere Pro', 'Sound Design'],
    ratio: '16:9',
    thumbnail: '/assets/case-event-2.webp',
    videoUrl: '/assets/preview-event.mp4',
  },
  {
    id: 'gens-djarum-2026',
    title: 'Gens Djarum 2026 Multi-City Recap',
    category: 'Event Recap',
    role: 'Event Recap • Lead Editor',
    deliverables: 'Landscape Aftermovie + Same-Day Reels',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    ratio: '16:9',
    thumbnail: '/assets/preview-event.webp',
    videoUrl: '/assets/preview-event.mp4',
  },
  {
    id: 'ai-commercial-avatar',
    title: 'AI Commercial & Avatar Production',
    category: 'AI Video',
    role: 'AI Video • Veo & AI Studio',
    deliverables: 'AI Spot + Lip-Sync Brand Avatar',
    tools: ['Google AI Studio', 'Veo', 'Runway'],
    ratio: '9:16',
    thumbnail: '/assets/preview-ai.webp',
    videoUrl: '/assets/preview-ai.mp4',
  },
  {
    id: 'programmatic-motion-remotion',
    title: 'Programmatic Motion & Kinetic Systems',
    category: 'AI Video',
    role: 'Motion Engineer & Editor',
    deliverables: 'Code-Driven Templates + 60fps Renders',
    tools: ['Remotion', 'HyperFrames', 'After Effects'],
    ratio: '16:9',
    thumbnail: '/assets/preview-motion.webp',
    videoUrl: '/assets/preview-motion.mp4',
  },
  {
    id: 'retention-social-reels',
    title: 'D2C & Creator Retention Edits',
    category: 'Reels/TikTok',
    role: 'Retention Editor',
    deliverables: '9:16 Hook Variations + Motion Overlays',
    tools: ['Premiere Pro', 'CapCut', 'DaVinci Resolve'],
    ratio: '16:9',
    thumbnail: '/assets/case-retention.webp',
    videoUrl: '/assets/showreel.mp4',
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
