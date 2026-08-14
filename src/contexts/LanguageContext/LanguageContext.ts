import { createContext } from 'react'
import type { AppLocale } from '../../i18n'

export type LanguageContextValue = {
  locale: AppLocale
  toggleLocale: () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
