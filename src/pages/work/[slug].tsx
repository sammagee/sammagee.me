import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next'

import { Article } from '@/components/article'
import { bundleMdx } from '@/lib/mdx-bundle'
import { collectPageLinks } from '@/lib/page-links'
import { listProjects, readProject } from '@/lib/projects'
import { projectPath } from '@/lib/site'

export default function WorkPage({
  meta,
  code,
  pageLinks,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <Article
      page={{ meta, path: projectPath(meta.slug), schemaType: 'Article' }}
      code={code}
      pageLinks={pageLinks}
    />
  )
}

export function getStaticPaths() {
  return {
    paths: listProjects().map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  }
}

export async function getStaticProps({
  params,
}: GetStaticPropsContext<{ slug: string }>) {
  const project = readProject(params.slug)
  return {
    props: {
      meta: project.meta,
      code: await bundleMdx(project),
      pageLinks: collectPageLinks(),
    },
  }
}
