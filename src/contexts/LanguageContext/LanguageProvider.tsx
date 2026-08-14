import { type PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { IntlProvider } from 'react-intl'
import { messages, type AppLocale } from '../../i18n'
import { LanguageContext, type LanguageContextValue } from './LanguageContext'

function getInitialLocale(): AppLocale {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const storedLocale = window.localStorage.getItem('artofcorr-locale')
  if (storedLocale === 'en' || storedLocale === 'de') {
    return storedLocale
  }

  return window.navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [locale, setLocale] = useState<AppLocale>(getInitialLocale)

  useEffect(() => {
    window.localStorage.setItem('artofcorr-locale', locale)
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      toggleLocale: () => {
        setLocale((currentLocale) => (currentLocale === 'en' ? 'de' : 'en'))
      },
    }),
    [locale],
  )

  return (
    <LanguageContext.Provider value={value}>
      <IntlProvider locale={locale} messages={messages[locale]}>
        {children}
      </IntlProvider>
    </LanguageContext.Provider>
  )
}
