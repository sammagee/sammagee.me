import { createContext } from 'react'

export const PageLinksContext = createContext<PageLinks>({})

export interface PageSummary {
  title: string
  subtitle: string | null
}

export type PageLinks = Record<string, PageSummary>
