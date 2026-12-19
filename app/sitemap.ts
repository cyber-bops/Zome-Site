import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

// The pages search engines should list, most important first.
const PAGES: [path: string, priority: number, change: 'weekly' | 'monthly'][] = [
  ['/', 1, 'weekly'],
  ['/enterprise', .9, 'weekly'],
  ['/care-fund', .8, 'monthly'],
  ['/help', .6, 'monthly'],
  ['/terms', .3, 'monthly'],
  ['/privacy', .3, 'monthly'],
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return PAGES.map(([path, priority, changeFrequency]) => ({
    url: `https://myzome.app${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }))
}
