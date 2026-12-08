import { site } from '@/lib/site'

const routes = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/work', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/about', changeFrequency: 'yearly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.8 },
  // Placeholder until the first posts land — no point asking Google to
  // re-crawl an empty page every week.
  { path: '/journal', changeFrequency: 'monthly', priority: 0.3 },
]

export default function sitemap() {
  const lastModified = new Date()
  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${site.url}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
