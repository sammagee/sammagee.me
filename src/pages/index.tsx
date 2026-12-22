import type { InferGetStaticPropsType } from 'next'

import { Home } from '@/components/home'
import { listPosts } from '@/lib/posts'
import { listProjects } from '@/lib/projects'

export default function IndexPage({
  projects,
  posts,
  builtAt,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return <Home projects={projects} posts={posts} builtAt={builtAt} />
}

export function getStaticProps() {
  return {
    props: {
      projects: listProjects(),
      posts: listPosts(),
      builtAt: Date.now(),
    },
  }
}
