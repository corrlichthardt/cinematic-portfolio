import type { ComponentType } from 'react'

export type MoonNavigationConfig = {
  labelId: string
  phaseFill: string
  angle: number
  path: string
}

export type SideNavigationConfig = {
  labelId: string
  path: string
}

export type AppRouteConfig = {
  path: string
  Component: ComponentType
}
