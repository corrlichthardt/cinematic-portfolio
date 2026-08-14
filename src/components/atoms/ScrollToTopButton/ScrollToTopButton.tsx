import { useEffect, useState } from 'react'
import { useIntl } from 'react-intl'
import type { ScrollToTopButtonProps } from './types'

export function ScrollToTopButton({ threshold = 320 }: ScrollToTopButtonProps) {
  const intl = useIntl()
  const [isVisible, setIsVisible] = useState(() => window.scrollY > threshold)

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > threshold)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateVisibility)
    }
  }, [threshold])

  if (!isVisible) {
    return null
  }

  function handleScrollToTop() {
    window.scrollTo({
      behavior: 'smooth',
      top: 0,
    })
  }

  return (
    <button
      aria-label={intl.formatMessage({ id: 'action.scrollTop' })}
      className="fixed bottom-5 right-5 z-40 h-12 w-12 border border-white/25 bg-black/70 text-[0.55rem] uppercase tracking-[0.22em] text-white shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-8 sm:right-8"
      onClick={handleScrollToTop}
      type="button"
    >
      {intl.formatMessage({ id: 'action.scrollTopShort' })}
    </button>
  )
}
