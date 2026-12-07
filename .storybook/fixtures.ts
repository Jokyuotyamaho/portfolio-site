import { siteProfile } from '../src/legacy/data/site'
import { works } from '../src/legacy/data/works'
import type { ExternalLink, SiteProfile, Work, WorkImage } from '../src/legacy/types/portfolio'

// Self-contained preview images keep stories usable without external image files.
function previewImage(label: string, color: string): WorkImage {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="${color}"/><circle cx="720" cy="150" r="180" fill="#ffffff" opacity=".12"/><text x="60" y="300" fill="#ffffff" font-family="sans-serif" font-size="48">${label}</text></svg>`
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: label }
}

export const screenshots: WorkImage[] = [
  { ...previewImage('Game preview', '#24496b'), caption: 'ゲームのメイン画面' },
  { ...previewImage('Settings preview', '#55507d'), caption: '設定画面' },
]

export const externalLinks: ExternalLink[] = [
  { label: 'ストアで見る', url: 'https://example.com/store', type: 'store' },
  { label: 'デモを遊ぶ', url: 'https://example.com/demo', type: 'demo' },
  { label: 'ソースコード', url: 'https://example.com/source', type: 'github' },
]

export const sampleWork: Work = {
  ...works[0],
  thumbnail: screenshots[0],
  heroImage: screenshots[0],
  screenshots,
  externalLinks,
}

export const sampleWorks: Work[] = [
  sampleWork,
  {
    ...sampleWork,
    id: 'illustration-preview',
    title: 'オリジナルイラスト',
    category: 'illustration',
    shortDescription: '色と光の表現に取り組んだオリジナルイラスト。',
    thumbnail: screenshots[1],
    displayOrder: 2,
  },
  {
    ...sampleWork,
    id: 'game-in-development',
    title: '開発中のゲーム',
    category: 'in-development',
    status: 'in-development',
    externalLinks: [],
    displayOrder: 3,
  },
]

export const sampleProfile: SiteProfile = {
  ...siteProfile,
  profileImage: previewImage('Profile preview', '#3a6374'),
  interests: ['ゲーム開発', 'デジタルイラスト', 'UIデザイン'],
  futureGoals: ['オリジナルゲームの公開', '表現の幅を広げる'],
  socialLinks: [
    { label: 'メールでお問い合わせ', url: 'mailto:hello@example.com', type: 'email' },
    { label: 'お問い合わせフォーム', url: 'https://example.com/contact', type: 'form' },
    { label: 'GitHub', url: 'https://example.com/profile', type: 'github' },
  ],
}
