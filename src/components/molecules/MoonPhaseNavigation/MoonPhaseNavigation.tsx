import { useLanguage } from '../../../contexts/LanguageContext'
import type { MoonPhaseNavigationProps } from './types'
import {
  buildMoonLinks,
  getFullScreenMenuPositionClassName,
  getHomeLinkToneClasses,
  getLightDesktopHomeLinkClasses,
  getLightDesktopMenuClasses,
  getMenuSurfaceClasses,
} from './utils/moonPhaseNavigationUtils'
import {
  MobileMenuTrigger,
  MoonLinkItem,
  NavigationSurface,
  OrbitDecorations,
} from './MoonPhaseNavigationParts'
import { useDocumentScrollLock } from '../../../hooks/useDocumentScrollLock'
import { useIntl } from 'react-intl'
import { useLocation } from 'react-router-dom'
import { useState } from 'react'

export function MoonPhaseNavigation({
  fullScreenMenu = false,
  hideClosedMobileMenu = false,
  menuTone = 'dark',
  mobileMenuId = 'mobile-moon-path',
  mobileMenuOpen,
  showMobileHomeLink = false,
  showMobileSocialLinks = false,
  mobileTrigger = 'internal',
}: MoonPhaseNavigationProps = {}) {
  const intl = useIntl()
  const { pathname } = useLocation()
  const { toggleLocale } = useLanguage()
  const [internalMobileMenuOpen, setInternalMobileMenuOpen] = useState(false)
  const isMobileMenuOpen = mobileMenuOpen ?? internalMobileMenuOpen
  const choosePathLabel = intl.formatMessage({ id: 'moon.choosePath' })
  const moonLinks = buildMoonLinks({ intl, toggleLocale })
  const handleMobileMenuToggle = () => {
    setInternalMobileMenuOpen((currentValue) => !currentValue)
  }
  useDocumentScrollLock(isMobileMenuOpen)

  return (
    <nav
      aria-label={choosePathLabel}
      className={`pointer-events-auto flex w-auto flex-col items-start justify-start ${fullScreenMenu ? `absolute left-0 top-0 h-0 w-0 ${getFullScreenMenuPositionClassName(menuTone)}` : 'relative [@media_(min-width:768px)_and_(min-height:851px)]:h-[29.15rem] [@media_(min-width:768px)_and_(min-height:851px)]:w-[29.15rem] [@media_(min-width:768px)_and_(min-height:851px)]:items-center [@media_(min-width:768px)_and_(min-height:851px)]:justify-center [@media_(min-width:768px)_and_(min-height:851px)]:p-0 lg:h-152 lg:w-152 [@media_(max-height:850px)]:lg:h-auto [@media_(max-height:850px)]:lg:w-auto'}`}
    >
      <MobileMenuTrigger
        controlsId={mobileMenuId}
        isOpen={isMobileMenuOpen}
        label={choosePathLabel}
        mobileTrigger={mobileTrigger}
        onToggle={handleMobileMenuToggle}
      />
      <p
        className={`absolute left-1/2 top-[calc(50%-.9rem)] hidden -translate-x-1/2 text-[0.55rem] uppercase tracking-[0.35em] text-white/60 [@media_(min-width:768px)_and_(min-height:851px)]:block ${fullScreenMenu ? 'md:hidden' : ''}`}
      >
        {choosePathLabel}
      </p>
      <OrbitDecorations
        fullScreenMenu={fullScreenMenu}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <NavigationSurface
        fullScreenMenu={fullScreenMenu}
        hideClosedMobileMenu={hideClosedMobileMenu}
        homeLabel={intl.formatMessage({ id: 'moon.home' })}
        homeLinkToneClasses={getHomeLinkToneClasses(menuTone)}
        isMobileMenuOpen={isMobileMenuOpen}
        lightDesktopHomeLinkClasses={getLightDesktopHomeLinkClasses(menuTone)}
        lightDesktopMenuClasses={getLightDesktopMenuClasses(menuTone)}
        menuSurfaceClasses={getMenuSurfaceClasses(menuTone)}
        mobileMenuId={mobileMenuId}
        showMobileHomeLink={showMobileHomeLink}
        showMobileSocialLinks={showMobileSocialLinks}
      >
        <div
          className={`flex flex-col items-start ${fullScreenMenu ? 'gap-4 md:gap-5' : 'gap-4 [@media_(min-width:768px)_and_(min-height:851px)]:contents'}`}
        >
          {moonLinks.map((moonLink) => (
            <MoonLinkItem
              key={`${moonLink.angle}-${moonLink.label}`}
              fullScreenMenu={fullScreenMenu}
              menuTone={menuTone}
              moonLink={moonLink}
              pathname={pathname}
            />
          ))}
        </div>
      </NavigationSurface>
    </nav>
  )
}
