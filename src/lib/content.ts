import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import matter from 'gray-matter'

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const SHOW_DRAFTS = process.env.VERCEL_ENV !== 'production'

export interface Collection {
  directory: string
  file: string
}

export interface ContentMeta {
  slug: string
  title: string
  subtitle: string | null
  description: string
  date: string
  updated: string | null
  draft: boolean
}

export interface MdxSource {
  source: string
  directory: string
}

export interface Content extends MdxSource {
  meta: ContentMeta
  frontmatter: Frontmatter
}

export interface Frontmatter {
  label: string
  data: Record<string, unknown>
}

export function contentSlugs({ directory, file }: Collection) {
  if (!existsSync(directory)) return []
  return readdirSync(directory).filter((slug) =>
    existsSync(join(directory, slug, file))
  )
}

export function readContent(collection: Collection, slug: string): Content {
  const directory = join(collection.directory, slug)
  const source = readFileSync(join(directory, collection.file), 'utf8')
  const frontmatter = {
    label: `${slug}/${collection.file}`,
    data: matter(source).data,
  }
  return { meta: parseMeta(slug, frontmatter), frontmatter, source, directory }
}

export function isVisible(meta: ContentMeta) {
  return SHOW_DRAFTS || !meta.draft
}

export function requiredText({ label, data }: Frontmatter, key: string) {
  const value = optionalText(data[key])
  if (value === null) throw new Error(`${label}: add a ${key}`)
  return value
}

export function requiredNumber({ label, data }: Frontmatter, key: string) {
  const value = data[key]
  if (typeof value === 'number') return value
  throw new Error(`${label}: ${key} must be a number`)
}

function parseMeta(slug: string, frontmatter: Frontmatter): ContentMeta {
  const { label, data } = frontmatter
  const title = requiredText(frontmatter, 'title')
  const subtitle = optionalText(data.subtitle)
  return {
    slug,
    title,
    subtitle,
    description: optionalText(data.description) ?? subtitle ?? title,
    date: requiredDate(label, data.date),
    updated: optionalDate(label, data.updated),
    draft: data.draft === true,
  }
}

function optionalText(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function requiredDate(label: string, value: unknown) {
  const date = toDateText(value)
  if (typeof date === 'string' && ISO_DATE.test(date)) return date
  throw new Error(`${label}: dates must be YYYY-MM-DD`)
}

function toDateText(value: unknown) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : value
}

function optionalDate(label: string, value: unknown) {
  return value === undefined ? null : requiredDate(label, value)
}
