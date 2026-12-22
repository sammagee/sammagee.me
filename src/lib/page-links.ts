import type { ContentMeta } from './content.ts'
import { listPosts } from './posts.ts'
import { postPath } from './site.ts'

export function collectPageLinks() {
  return Object.fromEntries(
    listPosts().map((post) => [postPath(post.slug), summarize(post)])
  )
}

function summarize({ title, subtitle }: ContentMeta) {
  return { title, subtitle }
}
