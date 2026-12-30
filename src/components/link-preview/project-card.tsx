import { ArrowUpRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { GlassPanel } from '@/components/tooltip'

export function ProjectCard({
  image,
  children,
}: {
  image: string
  children: ReactNode
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <GlassPanel
        aria-hidden={loaded}
        data-loaded={loaded}
        className="col-start-1 row-start-1 flex items-center gap-1 rounded-full px-3 py-1 transition-[opacity,scale] duration-100 ease-out data-[loaded=true]:scale-95 data-[loaded=true]:opacity-0 data-[loaded=true]:delay-150 motion-reduce:transition-none"
      >
        {children}
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </GlassPanel>
      <GlassPanel
        aria-hidden={!loaded}
        data-loaded={loaded}
        className="col-start-1 row-start-1 w-[min(18rem,calc(100vw-1.5rem))] origin-bottom scale-95 rounded-(--card-radius) p-(--card-inset) opacity-0 blur-[3px] transition-[opacity,scale,filter] delay-150 duration-200 ease-out [--card-inset:0.25rem] [--card-radius:1rem] group-data-[side=bottom]:origin-top data-[loaded=true]:scale-100 data-[loaded=true]:opacity-100 data-[loaded=true]:blur-none motion-reduce:transition-none"
      >
        <img
          src={image}
          alt=""
          width={1200}
          height={630}
          className="block h-auto w-full rounded-[calc(var(--card-radius)-var(--card-inset))]"
          onLoad={() => setLoaded(true)}
        />
        <div className="flex items-center justify-between px-2 pt-2 pb-1.5">
          {children}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </div>
      </GlassPanel>
    </>
  )
}
