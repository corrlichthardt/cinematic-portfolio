import deMessages from './locales/de.json'
import enMessages from './locales/en.json'

export const messages = {
  en: enMessages,
  de: deMessages,
} as const

export type AppLocale = keyof typeof messages
