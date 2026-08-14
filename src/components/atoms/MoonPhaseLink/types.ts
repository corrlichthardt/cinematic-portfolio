import type { CSSProperties } from 'react'

type MoonPhasePositionStyle = {
  '--moon-x': string
  '--moon-y': string
} & CSSProperties

type MoonPhaseLinkBaseProps = {
  isActive?: boolean
  label: string
  layout?: 'responsive' | 'stacked'
  phaseFill: string
  positionStyle: MoonPhasePositionStyle
  tone?: 'dark' | 'light' | 'lightOnDesktop'
}

export type RoutedMoonPhaseLinkProps = MoonPhaseLinkBaseProps & {
  to: string
  onClick?: never
  ariaLabel?: string
}

export type ActionMoonPhaseLinkProps = MoonPhaseLinkBaseProps & {
  to?: never
  onClick: () => void
  ariaLabel: string
}

export type MoonPhaseLinkProps =
  | RoutedMoonPhaseLinkProps
  | ActionMoonPhaseLinkProps

export type MoonPhaseLinkTone = NonNullable<MoonPhaseLinkProps['tone']>

export type MoonPhaseLinkLayout = NonNullable<MoonPhaseLinkProps['layout']>

export type MoonPhaseLinkClassNames = {
  labelClasses: string
  orbClasses: string
  sharedClasses: string
}

export type MoonPhaseLinkContentProps = {
  classNames: MoonPhaseLinkClassNames
  label: string
  layout: MoonPhaseLinkLayout
  phaseFill: string
}

export type MoonPhaseLinkWrapperProps = MoonPhaseLinkContentProps & {
  isActive: boolean
  positionStyle: MoonPhaseLinkProps['positionStyle']
}

export type MoonPhaseLinkClassNameOptions = {
  isActive: boolean
  layout: MoonPhaseLinkLayout
  tone: MoonPhaseLinkTone
}
