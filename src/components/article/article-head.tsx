import Head from 'next/head'

import {
  openGraph,
  pageTitle,
  pageUrl,
  structuredData,
  twitter,
  type ArticlePage,
} from './lib/metadata'

export function ArticleHead({ page }: { page: ArticlePage }) {
  const { meta, path } = page
  return (
    <Head>
      <title>{pageTitle(meta)}</title>
      <meta name="description" content={meta.description} />
      {meta.draft && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={pageUrl(path)} />
      {Object.entries(openGraph(page)).map(([property, content]) => (
        <meta key={property} property={property} content={content} />
      ))}
      {Object.entries(twitter(meta)).map(([name, content]) => (
        <meta key={name} name={name} content={content} />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(page) }}
      />
    </Head>
  )
}
