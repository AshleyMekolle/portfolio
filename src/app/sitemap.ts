import type { MetadataRoute } from 'next'
import { caseStudies } from '@/data/projects'
import { site } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    ...['/projects', '/education', '/experience', '/archive'].map((path) => ({ url: `${site.url}${path}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...caseStudies.map((c) => ({ url: `${site.url}/work/${c.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
