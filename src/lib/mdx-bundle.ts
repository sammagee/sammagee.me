import rehypeShiki from '@shikijs/rehype'
import { bundleMDX } from 'mdx-bundler'
import remarkGfm from 'remark-gfm'

import type { MdxSource } from './content.ts'

const SHIKI_OPTIONS = {
  themes: { light: 'github-light', dark: 'github-dark' },
  defaultColor: false,
} as const

type MdxOptions = Parameters<typeof bundleMDX>[0]['mdxOptions']
type ProcessorOptions = Parameters<NonNullable<MdxOptions>>[0]

export async function bundleMdx({ source, directory }: MdxSource) {
  const { code } = await bundleMDX({
    source,
    cwd: directory,
    mdxOptions: withPlugins,
    esbuildOptions: (options) => ({ ...options, minify: true }),
  })
  return code
}

function withPlugins(options: ProcessorOptions) {
  return {
    ...options,
    remarkPlugins: [...(options.remarkPlugins ?? []), remarkGfm],
    rehypePlugins: [
      ...(options.rehypePlugins ?? []),
      [rehypeShiki, SHIKI_OPTIONS],
    ],
  } as ProcessorOptions
}
