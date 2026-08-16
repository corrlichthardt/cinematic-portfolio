import { useLayoutEffect } from 'react'

export function useDocumentScrollLock(isLocked: boolean) {
  useLayoutEffect(() => {
    if (!isLocked) {
      return undefined
    }

    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    const previousBodyOverscrollBehavior =
      document.body.style.overscrollBehavior

    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'contain'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.body.style.overscrollBehavior = previousBodyOverscrollBehavior
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [isLocked])
}
