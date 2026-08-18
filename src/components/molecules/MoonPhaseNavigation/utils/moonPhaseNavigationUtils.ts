import { moonNavigationRoutes } from '../../../../router/navigation'
import type {
  BuildMoonLinksOptions,
  HomeLinkClassNameOptions,
  MenuTone,
  MoonLink,
  NavigationSurfaceClassNameOptions,
  NavigationSurfaceInnerClassNameOptions,
} from '../types'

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
    ? 'md:bg-white md:shadow-[0_24px_60px_rgba(0,0,0,0.16)] md:backdrop-blur-0'
    : ''
}

export function getHomeLinkToneClasses(menuTone: MenuTone): string {
  return menuTone === 'light'
    ? 'border-black/20 text-black/78 hover:border-gold hover:text-black'
    : 'border-white/22 text-white/82 hover:border-gold hover:text-white'
}

export function getLightDesktopHomeLinkClasses(menuTone: MenuTone): string {
  return menuTone === 'lightOnDesktop'
    ? 'md:border-black/20 md:text-black/78 md:hover:border-gold md:hover:text-black'
    : ''
}

export function getFullScreenMenuPositionClassName(menuTone: MenuTone): string {
  return menuTone === 'dark' ? 'md:top-full' : 'md:top-[calc(100%+1px)]'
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
    ? `inset-x-0 bottom-0 top-20 overflow-y-auto py-5 md:absolute md:inset-auto md:left-0 md:top-0 md:max-h-[calc(100vh-8rem)] md:w-[min(24rem,calc(100vw-2rem))] md:p-6 ${lightDesktopMenuClasses}`
    : 'inset-0 overflow-hidden bg-black [@media_(min-width:768px)_and_(min-height:851px)]:contents [@media_(min-width:768px)_and_(min-height:851px)]:overflow-visible [@media_(min-width:768px)_and_(min-height:851px)]:bg-transparent [@media_(min-width:768px)_and_(min-height:851px)]:p-0 [@media_(min-width:768px)_and_(min-height:851px)]:opacity-100 [@media_(min-width:768px)_and_(min-height:851px)]:shadow-none [@media_(min-width:768px)_and_(min-height:851px)]:backdrop-blur-0'
  const closedClasses = fullScreenMenu
    ? ''
    : '[@media_(min-width:768px)_and_(min-height:851px)]:visible'
  const visibilityClasses = isMobileMenuOpen
    ? 'visible opacity-100'
    : `invisible opacity-0 ${closedClasses}`

  return `fixed z-50 overflow-x-hidden px-5 pb-6 transition-[opacity,visibility] duration-500 ${menuSurfaceClasses} ${layoutClasses} ${visibilityClasses}`
}

export function getNavigationSurfaceInnerClassName({
  fullScreenMenu,
  hasMobileFooter,
}: NavigationSurfaceInnerClassNameOptions): string {
  if (fullScreenMenu) {
    return 'relative flex min-h-full flex-col justify-between gap-4'
  }

  if (hasMobileFooter) {
    return 'relative mt-20 flex max-h-[calc(100svh-9.5rem)] flex-col gap-4 overflow-y-auto pb-4 [@media_(min-width:768px)_and_(min-height:851px)]:mt-0 [@media_(min-width:768px)_and_(min-height:851px)]:max-h-none [@media_(min-width:768px)_and_(min-height:851px)]:overflow-visible [@media_(min-width:768px)_and_(min-height:851px)]:p-0 [@media_(min-width:768px)_and_(min-height:851px)]:contents'
  }

  return 'relative mt-20 flex min-h-full max-h-[calc(100svh-5rem)] flex-col justify-between gap-4 overflow-y-auto py-5 [@media_(min-width:768px)_and_(min-height:851px)]:mt-0 [@media_(min-width:768px)_and_(min-height:851px)]:max-h-none [@media_(min-width:768px)_and_(min-height:851px)]:overflow-visible [@media_(min-width:768px)_and_(min-height:851px)]:p-0 [@media_(min-width:768px)_and_(min-height:851px)]:contents'
}

export function getHomeLinkClassName({
  fullScreenMenu,
  homeLinkToneClasses,
  lightDesktopHomeLinkClasses,
}: HomeLinkClassNameOptions): string {
  return `block w-full border px-5 py-4 text-center text-[0.62rem] uppercase tracking-[0.34em] transition ${homeLinkToneClasses} ${lightDesktopHomeLinkClasses} ${fullScreenMenu ? '' : '[@media_(min-width:768px)_and_(min-height:851px)]:hidden'}`
}
