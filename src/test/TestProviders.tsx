import type { PropsWithChildren } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { LanguageProvider } from '../contexts/LanguageContext'

type TestProvidersProps = PropsWithChildren<{
  initialEntries?: string[]
}>

export function TestProviders({
  children,
  initialEntries = ['/'],
}: TestProvidersProps) {
  return (
    <MemoryRouter initialEntries={initialEntries}>
      <LanguageProvider>{children}</LanguageProvider>
    </MemoryRouter>
  )
}
