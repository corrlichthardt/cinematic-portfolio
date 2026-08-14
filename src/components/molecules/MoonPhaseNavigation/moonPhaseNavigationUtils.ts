import { moonNavigationRoutes } from '../../../router/navigation'
import type {
  BuildMoonLinksOptions,
  HomeLinkClassNameOptions,
  MenuTone,
  MoonLink,
  NavigationSurfaceClassNameOptions,
} from './types'

export function getMoonPositionStyle(angle: number) {
  const radians = (angle * Math.PI) / 180
  const radius = 44.6
  const x = 50 + radius * Math.cos(radians)
  const y = 50 + radius * Math.sin(radians)

  return {
    '--moon-x': `${x}%`,
    '--moon-y': `${y}%`,
  }
}

export function getMenuSurfaceClasses(menuTone: MenuTone): string {
  return menuTone === 'light'
    ? 'bg-white shadow-[0_24px_60px_rgba(0,0,0,0.16)] backdrop-blur-0'
    : 'bg-black/94 shadow-[0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-sm'
}

export function getLightDesktopMenuClasses(menuTone: MenuTone): string {
  return menuTone === 'lightOnDesktop'
    ? 'sm:bg-white sm:shadow-[0_24px_60px_rgba(0,0,0,0.16)] sm:backdrop-blur-0'
    : ''
}

export function getHomeLinkToneClasses(menuTone: MenuTone): string {
  return menuTone === 'light'
    ? 'border-black/20 text-black/78 hover:border-gold hover:text-black'
    : 'border-white/22 text-white/82 hover:border-gold hover:text-white'
}

export function getLightDesktopHomeLinkClasses(menuTone: MenuTone): string {
  return menuTone === 'lightOnDesktop'
    ? 'sm:border-black/20 sm:text-black/78 sm:hover:border-gold sm:hover:text-black'
    : ''
}

export function getFullScreenMenuPositionClassName(menuTone: MenuTone): string {
  return menuTone === 'dark' ? 'sm:top-full' : 'sm:top-[calc(100%+1px)]'
}

export function isActionMoonLink(
  moonLink: MoonLink,
): moonLink is Extract<MoonLink, { onClick: () => void }> {
  return (
    typeof moonLink.onClick === 'function' &&
    typeof moonLink.ariaLabel === 'string'
  )
}

function sortMoonLinksClockwise(
  moonLinks: readonly MoonLink[],
): readonly MoonLink[] {
  return [...moonLinks].sort((leftLink, rightLink) => {
    return leftLink.angle - rightLink.angle
  })
}

export function buildMoonLinks({
  intl,
  toggleLocale,
}: BuildMoonLinksOptions): readonly MoonLink[] {
  return sortMoonLinksClockwise([
    ...moonNavigationRoutes.map((route) => ({
      to: route.path,
      label: intl.formatMessage({ id: route.labelId }),
      phaseFill: route.phaseFill,
      angle: route.angle,
    })),
    {
      onClick: toggleLocale,
      ariaLabel: intl.formatMessage({ id: 'moon.languageAria' }),
      label: intl.formatMessage({ id: 'moon.language' }),
      phaseFill:
        'radial-gradient(circle at 28% 50%, #f4efe7 0 48%, transparent 49%), #0d0a0a',
      angle: 225,
    },
  ])
}

export function getNavigationSurfaceClassName({
  fullScreenMenu,
  isMobileMenuOpen,
  lightDesktopMenuClasses,
  menuSurfaceClasses,
}: NavigationSurfaceClassNameOptions): string {
  const layoutClasses = fullScreenMenu
    ? `pt-24 sm:absolute sm:inset-auto sm:left-0 sm:top-0 sm:max-h-[calc(100vh-8rem)] sm:w-[min(24rem,calc(100vw-2rem))] sm:overflow-auto sm:p-6 ${lightDesktopMenuClasses}`
    : 'pt-24 sm:contents sm:overflow-visible sm:bg-transparent sm:p-0 sm:opacity-100 sm:shadow-none sm:backdrop-blur-0'
  const closedClasses = fullScreenMenu ? '' : 'sm:visible'
  const visibilityClasses = isMobileMenuOpen
    ? 'visible opacity-100'
    : `invisible opacity-0 ${closedClasses}`

  return `fixed inset-0 z-10 overflow-hidden px-5 pb-6 transition-[opacity,visibility] duration-500 ${menuSurfaceClasses} ${layoutClasses} ${visibilityClasses}`
}

export function getNavigationSurfaceInnerClassName(
  fullScreenMenu: boolean,
): string {
  return `relative flex h-full flex-col justify-between gap-8 ${fullScreenMenu ? '' : 'sm:contents'}`
}

export function getHomeLinkClassName({
  fullScreenMenu,
  homeLinkToneClasses,
  lightDesktopHomeLinkClasses,
}: HomeLinkClassNameOptions): string {
  return `block w-full border px-5 py-4 text-center text-[0.62rem] uppercase tracking-[0.34em] transition ${homeLinkToneClasses} ${lightDesktopHomeLinkClasses} ${fullScreenMenu ? '' : 'sm:hidden'}`
}
