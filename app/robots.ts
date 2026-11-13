import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

// Every page is public and meant to be found.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://myzome.app/sitemap.xml',
    host: 'https://myzome.app',
  }
}
