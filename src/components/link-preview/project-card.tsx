import { ArrowUpRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export function ProjectCard({
  image,
  children,
}: {
  image: string
  children: ReactNode
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <span className="block w-[min(17rem,calc(100vw-3rem))]">
      <span
        data-loaded={loaded}
        className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out data-[loaded=true]:grid-rows-[1fr] data-[loaded=true]:opacity-100 motion-reduce:transition-none"
      >
        <span className="min-h-0 overflow-hidden">
          <img
            src={image}
            alt=""
            width={1200}
            height={630}
            className="mb-2 block h-auto w-full rounded-lg"
            onLoad={() => setLoaded(true)}
          />
        </span>
      </span>
      <span className="flex items-center gap-1">
        {children}
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </span>
    </span>
  )
}
