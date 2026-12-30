import { useState, type ComponentProps } from 'react'

import { cn } from '@/lib/utils'

import { useLiquidGlass } from './hooks/use-liquid-glass'
import { LiquidGlassFilter } from './liquid-glass-filter'

export function GlassPanel({
  className,
  children,
  ...props
}: ComponentProps<'div'>) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null)
  const glass = useLiquidGlass(panel)
  return (
    <div
      {...props}
      ref={setPanel}
      className={cn('liquid-glass', className)}
      style={glass?.style}
    >
      {glass && <LiquidGlassFilter id={glass.id} size={glass.size} />}
      {children}
    </div>
  )
}
