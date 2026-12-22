import type { ContentMeta } from './content.ts'
import { listPosts } from './posts.ts'
import { listProjects } from './projects.ts'
import { postPath, projectPath } from './site.ts'

export function collectPageLinks() {
  return Object.fromEntries([
    ...listPosts().map((post) => [postPath(post.slug), summarize(post)]),
    ...listProjects().map((project) => [
      projectPath(project.slug),
      summarize(project),
    ]),
  ])
}

function summarize({ title, subtitle }: ContentMeta) {
  return { title, subtitle }
}
