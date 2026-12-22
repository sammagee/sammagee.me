import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next'

import { Article } from '@/components/article'
import { bundleMdx } from '@/lib/mdx-bundle'
import { collectPageLinks } from '@/lib/page-links'
import { listPosts, readPost } from '@/lib/posts'
import { postPath } from '@/lib/site'

export default function ThoughtsPage({
  meta,
  code,
  pageLinks,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <Article
      page={{ meta, path: postPath(meta.slug), schemaType: 'BlogPosting' }}
      code={code}
      pageLinks={pageLinks}
    />
  )
}

export function getStaticPaths() {
  return {
    paths: listPosts().map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  }
}

export async function getStaticProps({
  params,
}: GetStaticPropsContext<{ slug: string }>) {
  const post = readPost(params.slug)
  return {
    props: {
      meta: post.meta,
      code: await bundleMdx(post),
      pageLinks: collectPageLinks(),
    },
  }
}
