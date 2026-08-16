import { useEffect, useState } from 'react'
import {
  canUseCustomCursor,
  isInteractiveElement,
  isNativeCursorElement,
} from '../utils/customCursorUtils'
import type { CustomCursorState } from '../types'

export function useCustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [cursorState, setCursorState] = useState<CustomCursorState>({
    isHoveringInteractive: false,
    isUsingNativeCursor: false,
    isVisible: false,
    x: 0,
    y: 0,
  })

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return undefined
    }

    const pointerMediaQuery = window.matchMedia('(pointer: fine)')
    const motionMediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    function updateAvailability() {
      setIsEnabled(canUseCustomCursor())
    }

    updateAvailability()
    pointerMediaQuery.addEventListener('change', updateAvailability)
    motionMediaQuery.addEventListener('change', updateAvailability)

    return () => {
      pointerMediaQuery.removeEventListener('change', updateAvailability)
      motionMediaQuery.removeEventListener('change', updateAvailability)
    }
  }, [])

  useEffect(() => {
    if (!isEnabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return undefined
    }

    function handlePointerMove(event: PointerEvent) {
      const isUsingNativeCursor = isNativeCursorElement(event.target)

      setCursorState({
        isHoveringInteractive: isInteractiveElement(event.target),
        isUsingNativeCursor,
        isVisible: true,
        x: event.clientX,
        y: event.clientY,
      })
    }

    function handlePointerLeave() {
      setCursorState((currentState) => ({
        ...currentState,
        isVisible: false,
      }))
    }

    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [isEnabled])

  return {
    cursorState,
    isEnabled,
  }
}
