import { ViewTransition } from 'react'

import { Masthead } from '@/components/masthead'
import { SiteLayout } from '@/components/site-layout'
import { JOB_TITLE, NAME, titleTransition } from '@/lib/site'

import { ArticleHead } from './article-head'
import { BackLink } from './back-link'
import type { ArticlePage } from './lib/metadata'
import { PageLinksContext, type PageLinks } from './lib/page-links-context'
import { MdxContent } from './mdx-content'

export function Article({
  page,
  code,
  pageLinks,
}: {
  page: ArticlePage
  code: string
  pageLinks: PageLinks
}) {
  const { meta, path } = page
  return (
    <>
      <ArticleHead page={page} />
      <SiteLayout>
        <header className="relative mb-21 md:mb-14">
          <BackLink />
          <ViewTransition name={titleTransition(path)}>
            <Masthead title={meta.title} subtitle={meta.subtitle} />
          </ViewTransition>
        </header>
        <main>
          <article className="post-body text-gray-1100">
            <PageLinksContext.Provider value={pageLinks}>
              <MdxContent code={code} />
            </PageLinksContext.Provider>
          </article>
        </main>
        <footer className="mt-21 md:mt-14">
          <Masthead heading="p" title={NAME} subtitle={JOB_TITLE} href="/" />
        </footer>
      </SiteLayout>
    </>
  )
}
