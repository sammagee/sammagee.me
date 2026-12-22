import { ViewTransition, type ReactNode } from 'react'

import { PageLink } from '@/components/link-preview'
import type { ContentMeta } from '@/lib/content'
import { titleTransition } from '@/lib/site'

export function PageRow({
  page,
  href,
  children,
}: {
  page: ContentMeta
  href: string
  children: ReactNode
}) {
  return (
    <ViewTransition name={titleTransition(href)}>
      <li>
        <PageLink
          href={href}
          title={page.title}
          subtitle={page.subtitle}
          className="rounded-sm text-gray-1100 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-1200"
        >
          <span className="font-medium">{page.title}</span> {children}
        </PageLink>
      </li>
    </ViewTransition>
  )
}
