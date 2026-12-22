import type { Issue } from './types.ts'

const CONTENT_FILES: Record<string, string> = {
  'src/posts': 'post.mdx',
  'src/projects': 'project.mdx',
}
export const CONTENT_ROOTS = Object.keys(CONTENT_FILES)
const KEBAB_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const KEBAB_SOURCE = /^[a-z0-9]+(-[a-z0-9]+)*\.tsx?$/

export function checkContent(paths: string[], directories: string[]): Issue[] {
  return [
    ...paths.flatMap(contentFileIssues),
    ...directories.flatMap((dir) => contentFolderIssues(dir, paths)),
  ]
}

export function contentFolder(path: string) {
  return contentRoot(path) ? path.split('/').slice(0, 3).join('/') : null
}

function contentRoot(path: string) {
  return CONTENT_ROOTS.find((root) => path.startsWith(`${root}/`))
}

function issue(file: string, message: string): Issue {
  return { file, line: 1, message }
}

function contentFileIssues(path: string): Issue[] {
  const root = contentRoot(path)
  if (!root) return strayMdxIssues(path)
  return isContentEntry(root, path)
    ? []
    : [
        issue(
          path,
          `content is ${root}/<kebab-slug>/${CONTENT_FILES[root]} plus kebab-case .ts/.tsx files beside it, with no subfolders`
        ),
      ]
}

function isContentEntry(root: string, path: string) {
  const [slug, file, ...nested] = path.slice(root.length + 1).split('/')
  return [
    !nested.length,
    KEBAB_SLUG.test(slug),
    file === CONTENT_FILES[root] || KEBAB_SOURCE.test(file),
  ].every(Boolean)
}

function strayMdxIssues(path: string) {
  const homes = Object.entries(CONTENT_FILES)
    .map(([root, file]) => `${root}/<slug>/${file}`)
    .join(' or ')
  return path.endsWith('.mdx')
    ? [issue(path, `MDX lives only in ${homes}`)]
    : []
}

function contentFolderIssues(dir: string, paths: string[]) {
  const file = CONTENT_FILES[contentRoot(dir)]
  return paths.includes(`${dir}/${file}`)
    ? []
    : [issue(dir, `${dir} needs a ${file}`)]
}
