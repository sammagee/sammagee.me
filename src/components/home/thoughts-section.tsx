import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/tooltip'
import type { ContentMeta } from '@/lib/content'
import { postPath } from '@/lib/site'

import { useRelativeTime } from './hooks/use-relative-time'
import { PageRow } from './page-row'

const FULL_DATE = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export function ThoughtsSection({
  posts,
  builtAt,
}: {
  posts: ContentMeta[]
  builtAt: number
}) {
  if (!posts.length) return null
  return (
    <section className="mt-21 md:mt-14" aria-labelledby="thoughts">
      <h2 id="thoughts" className="mb-4 block font-medium">
        Thoughts
      </h2>
      <ul className="flex flex-col gap-2">
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} builtAt={builtAt} />
        ))}
      </ul>
    </section>
  )
}

function PostRow({ post, builtAt }: { post: ContentMeta; builtAt: number }) {
  const age = useRelativeTime(post.date, builtAt)
  return (
    <PageRow page={post} href={postPath(post.slug)}>
      <RelativeDate date={post.date} age={age} />
    </PageRow>
  )
}

function RelativeDate({ date, age }: { date: string; age: string }) {
  return (
    <Tooltip trackCursorAxis="both">
      <TooltipTrigger
        render={
          <time dateTime={date} className="text-gray-1000 tabular-nums" />
        }
      >
        {age}
      </TooltipTrigger>
      <TooltipContent>{FULL_DATE.format(new Date(date))}</TooltipContent>
    </Tooltip>
  )
}
