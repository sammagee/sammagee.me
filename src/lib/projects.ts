import { join } from 'node:path'

import {
  contentSlugs,
  isVisible,
  readContent,
  requiredNumber,
  requiredText,
  type ContentMeta,
} from './content.ts'

const PROJECTS = {
  directory: join(process.cwd(), 'src', 'projects'),
  file: 'project.mdx',
}

export interface ProjectMeta extends ContentMeta {
  context: string
  order: number
}

export function listProjects(): ProjectMeta[] {
  return contentSlugs(PROJECTS)
    .map((slug) => projectMeta(slug))
    .filter(isVisible)
    .toSorted((a, b) => a.order - b.order)
}

export function readProject(slug: string) {
  return readContent(PROJECTS, slug)
}

function projectMeta(slug: string): ProjectMeta {
  const { meta, frontmatter } = readProject(slug)
  return {
    ...meta,
    context: requiredText(frontmatter, 'context'),
    order: requiredNumber(frontmatter, 'order'),
  }
}
