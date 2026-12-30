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
      {previewImage ? (
        <TooltipContent
          surface="custom"
          data-slot="tooltip-content"
          className="group grid items-end justify-items-center text-sm font-medium text-gray-1200 transition-opacity duration-150 [--glass-blur:8px] data-ending-style:opacity-0 data-[side=bottom]:items-start motion-reduce:transition-none"
        >
          <ProjectCard key={previewImage} image={previewImage}>
            {children}
          </ProjectCard>
        </TooltipContent>
      ) : (
        <TooltipContent className={`${CARD} [--glass-blur:8px]`}>
          <ExternalCard preview={linkPreview(href)} />
        </TooltipContent>
      )}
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
