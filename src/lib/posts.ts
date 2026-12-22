import { join } from 'node:path'

import {
  contentSlugs,
  isVisible,
  readContent,
  type ContentMeta,
} from './content.ts'

const POSTS = {
  directory: join(process.cwd(), 'src', 'posts'),
  file: 'post.mdx',
}

export function listPosts(): ContentMeta[] {
  return contentSlugs(POSTS)
    .map((slug) => readPost(slug).meta)
    .filter(isVisible)
    .toSorted(newestFirst)
}

export function readPost(slug: string) {
  return readContent(POSTS, slug)
}

function newestFirst(a: ContentMeta, b: ContentMeta) {
  return b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
}
