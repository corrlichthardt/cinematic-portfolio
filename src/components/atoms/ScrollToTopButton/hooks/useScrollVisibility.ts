import { useEffect, useState } from 'react'

export function useScrollVisibility(threshold: number) {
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

  return isVisible
}
