import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

import type { ContentMeta } from '../../src/lib/content.ts'
import { listPosts } from '../../src/lib/posts.ts'
import { listProjects } from '../../src/lib/projects.ts'
import {
  postPath,
  projectPath,
  SITE_ORIGIN,
  SITE_URL,
} from '../../src/lib/site.ts'

const OUTPUT = join(process.cwd(), 'public', 'sitemap.xml')
const HOME_LASTMOD = '2026-12-22'

interface Entry {
  loc: string
  lastmod: string
}

function writeSitemap() {
  const posts = listPosts().filter(isPublished)
  const projects = listProjects().filter(isPublished)
  const entries = [
    homeEntry([...projects, ...posts]),
    ...projects.map((project) => pageEntry(projectPath(project.slug), project)),
    ...posts.map((post) => pageEntry(postPath(post.slug), post)),
  ]
  writeFileSync(OUTPUT, sitemapXml(entries))
  console.log(`sitemap.xml: ${entries.length} URL(s)`)
}

function isPublished(page: ContentMeta) {
  return !page.draft
}

function homeEntry(pages: ContentMeta[]): Entry {
  const dates = [HOME_LASTMOD, ...pages.map(lastModified)]
  return { loc: SITE_URL, lastmod: dates.toSorted().at(-1) }
}

function pageEntry(path: string, page: ContentMeta): Entry {
  return { loc: `${SITE_ORIGIN}${path}`, lastmod: lastModified(page) }
}

function lastModified(page: ContentMeta) {
  return page.updated ?? page.date
}

function sitemapXml(entries: Entry[]) {
  const urls = entries.map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

writeSitemap()
