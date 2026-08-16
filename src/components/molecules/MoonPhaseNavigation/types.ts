import type { ReactNode } from 'react'
import type { IntlShape } from 'react-intl'

type RoutedMoonLink = {
  to: string
  onClick?: never
  ariaLabel?: string
  label: string
  phaseFill: string
  angle: number
}

type ActionMoonLink = {
  to?: never
  onClick: () => void
  ariaLabel: string
  label: string
  phaseFill: string
  angle: number
}

export type MoonLink = RoutedMoonLink | ActionMoonLink

export type MoonPhaseNavigationProps = {
  fullScreenMenu?: boolean
  hideClosedMobileMenu?: boolean
  menuTone?: 'dark' | 'light' | 'lightOnDesktop'
  mobileMenuId?: string
  mobileMenuOpen?: boolean
  showMobileHomeLink?: boolean
  showMobileSocialLinks?: boolean
  mobileTrigger?: 'internal' | 'external'
}

export type MenuTone = NonNullable<MoonPhaseNavigationProps['menuTone']>

export type MobileTrigger = NonNullable<
  MoonPhaseNavigationProps['mobileTrigger']
>

export type MobileMenuTriggerProps = {
  controlsId: string
  isOpen: boolean
  label: string
  mobileTrigger: MobileTrigger
  onToggle: () => void
}

export type OrbitDecorationsProps = {
  fullScreenMenu: boolean
  isMobileMenuOpen: boolean
}

export type MoonLinkItemProps = {
  fullScreenMenu: boolean
  menuTone: MenuTone
  moonLink: MoonLink
  pathname: string
}

export type NavigationSurfaceProps = {
  children: ReactNode
  fullScreenMenu: boolean
  hideClosedMobileMenu: boolean
  homeLabel: string
  homeLinkToneClasses: string
  isMobileMenuOpen: boolean
  lightDesktopHomeLinkClasses: string
  lightDesktopMenuClasses: string
  menuSurfaceClasses: string
  mobileMenuId: string
  showMobileHomeLink: boolean
  showMobileSocialLinks: boolean
}

export type BuildMoonLinksOptions = {
  intl: IntlShape
  toggleLocale: () => void
}

export type NavigationSurfaceClassNameOptions = {
  fullScreenMenu: boolean
  isMobileMenuOpen: boolean
  lightDesktopMenuClasses: string
  menuSurfaceClasses: string
}

export type NavigationSurfaceInnerClassNameOptions = {
  fullScreenMenu: boolean
  hasMobileFooter: boolean
}

export type HomeLinkClassNameOptions = {
  fullScreenMenu: boolean
  homeLinkToneClasses: string
  lightDesktopHomeLinkClasses: string
}
