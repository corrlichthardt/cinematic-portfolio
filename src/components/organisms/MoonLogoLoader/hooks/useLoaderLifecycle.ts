import { useEffect, useState } from 'react'

const loaderExitDurationMs = 650

export function useLoaderLifecycle({
  durationMs,
  onComplete,
}: {
  durationMs: number
  onComplete?: () => void
}) {
  const [isLeaving, setIsLeaving] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => {
      setIsLeaving(true)
    }, durationMs)
    const removeTimer = window.setTimeout(() => {
      setIsVisible(false)
      onComplete?.()
    }, durationMs + loaderExitDurationMs)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [durationMs, onComplete])

  return {
    isLeaving,
    isVisible,
  }
}
