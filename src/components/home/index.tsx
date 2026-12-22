import { SiteHeader } from '@/components/site-header'
import { SiteLayout } from '@/components/site-layout'
import type { ContentMeta } from '@/lib/content'
import type { ProjectMeta } from '@/lib/projects'

import { HomeHead } from './home-head'
import { MoreSection } from './more-section'
import { ThoughtsSection } from './thoughts-section'
import { WhoSection } from './who-section'
import { WorkSection } from './work-section'

export function Home({
  projects,
  posts,
  builtAt,
}: {
  projects: ProjectMeta[]
  posts: ContentMeta[]
  builtAt: number
}) {
  return (
    <>
      <HomeHead />
      <SiteLayout fit>
        <SiteHeader />
        <main>
          <WhoSection />
          <WorkSection projects={projects} />
          <ThoughtsSection posts={posts} builtAt={builtAt} />
          <MoreSection />
        </main>
      </SiteLayout>
    </>
  )
}
