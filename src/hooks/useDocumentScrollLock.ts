import { useLayoutEffect } from 'react'

export function useDocumentScrollLock(isLocked: boolean) {
  useLayoutEffect(() => {
    if (!isLocked) {
      return undefined
    }

    const scrollY = window.scrollY
    const previousBodyOverflow = document.body.style.overflow
    const previousBodyOverscrollBehavior =
      document.body.style.overscrollBehavior
    const previousBodyPosition = document.body.style.position
    const previousBodyTop = document.body.style.top
    const previousBodyWidth = document.body.style.width
    const previousBodyLeft = document.body.style.left
    const previousBodyRight = document.body.style.right
    const previousDocumentOverflow = document.documentElement.style.overflow

    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'contain'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.body.style.overscrollBehavior = previousBodyOverscrollBehavior
      document.body.style.position = previousBodyPosition
      document.body.style.top = previousBodyTop
      document.body.style.width = previousBodyWidth
      document.body.style.left = previousBodyLeft
      document.body.style.right = previousBodyRight
      document.documentElement.style.overflow = previousDocumentOverflow

      if (scrollY > 0) {
        window.scrollTo({ top: scrollY })
      }
    }
  }, [isLocked])
}
