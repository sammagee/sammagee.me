import Link from 'next/link'
import type { ComponentProps } from 'react'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/tooltip'

import { ExternalCard } from './external-card'
import { linkPreview } from './lib/previews'
import { PostCard } from './post-card'
import { ProjectCard } from './project-card'

const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' }
const CARD =
  'max-w-80 rounded-[0.875rem] px-3 py-2.5 supports-[corner-shape:squircle]:rounded-[1.25rem] supports-[corner-shape:squircle]:[corner-shape:squircle]'
const PROJECT_POSITIONER =
  'grid items-end [--project-image-width:min(17rem,calc(100vw-3rem))] before:col-start-1 before:row-start-1 before:box-content before:aspect-[1200/630] before:w-(--project-image-width) before:pt-12 data-[side=bottom]:items-start [&>[data-slot=tooltip-content]]:col-start-1 [&>[data-slot=tooltip-content]]:row-start-1'

type AnchorProps = ComponentProps<'a'> & { href: string }

export function ExternalLink({
  href,
  children,
  previewImage,
  ...props
}: AnchorProps & { previewImage?: string }) {
  return (
    <Tooltip trackCursorAxis="both">
      <TooltipTrigger render={<a href={href} {...NEW_TAB} {...props} />}>
        {children}
      </TooltipTrigger>
      <TooltipContent
        positionerClassName={previewImage ? PROJECT_POSITIONER : undefined}
        className={`${CARD} [--glass-blur:8px]`}
      >
        {previewImage ? (
          <ProjectCard key={previewImage} image={previewImage}>
            {children}
          </ProjectCard>
        ) : (
          <ExternalCard preview={linkPreview(href)} />
        )}
      </TooltipContent>
    </Tooltip>
  )
}

export function PostLink({
  href,
  title,
  subtitle,
  children,
  ...props
}: AnchorProps & { title: string; subtitle: string | null }) {
  return (
    <Tooltip trackCursorAxis="both">
      <TooltipTrigger render={<Link href={href} {...props} />}>
        {children}
      </TooltipTrigger>
      <TooltipContent className={CARD}>
        <PostCard title={title} subtitle={subtitle} />
      </TooltipContent>
    </Tooltip>
  )
}
