import { SiteHeader } from '@/components/site-header'
import { SiteLayout } from '@/components/site-layout'
import type { ContentMeta } from '@/lib/content'

import { HomeHead } from './home-head'
import { MoreSection } from './more-section'
import { ThoughtsSection } from './thoughts-section'
import { WhoSection } from './who-section'

export function Home({
  posts,
  builtAt,
}: {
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
          <ThoughtsSection posts={posts} builtAt={builtAt} />
          <MoreSection />
        </main>
      </SiteLayout>
    </>
  )
}
