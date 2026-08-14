import type { CSSProperties } from 'react'

export type MoonLogoLoaderProps = {
  durationMs?: number
  onComplete?: () => void
}

export type Star = {
  angle: string
  delay: string
  duration: string
  endX: string
  endY: string
  size: string
  startX: string
  startY: string
}

export type StarStyle = CSSProperties & {
  '--star-angle': string
  '--star-duration': string
  '--star-end-x': string
  '--star-end-y': string
  '--star-start-x': string
  '--star-start-y': string
}
