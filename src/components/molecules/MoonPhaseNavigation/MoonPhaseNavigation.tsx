import { MoonPhaseLink } from '../../atoms/MoonPhaseLink'
import { useLanguage } from '../../../contexts/LanguageContext'
import type {
  MobileMenuTriggerProps,
  MoonLinkItemProps,
  MoonPhaseNavigationProps,
  NavigationSurfaceProps,
  OrbitDecorationsProps,
} from './types'
import {
  buildMoonLinks,
  getFullScreenMenuPositionClassName,
  getHomeLinkClassName,
  getHomeLinkToneClasses,
  getLightDesktopHomeLinkClasses,
  getLightDesktopMenuClasses,
  getMenuSurfaceClasses,
  getMoonPositionStyle,
  getNavigationSurfaceClassName,
  getNavigationSurfaceInnerClassName,
  isActionMoonLink,
} from './moonPhaseNavigationUtils'
import { useIntl } from 'react-intl'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function MobileMenuTrigger({
  controlsId,
  isOpen,
  label,
  mobileTrigger,
  onToggle,
}: MobileMenuTriggerProps) {
  if (mobileTrigger === 'external') {
    return null
  }

  return (
    <button
      aria-controls={controlsId}
      aria-expanded={isOpen}
      className="relative z-20 inline-flex items-center gap-3 border border-white/20 bg-black/45 px-4 py-3 text-left text-[0.58rem] uppercase tracking-[0.32em] text-white/80 shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition hover:border-gold hover:text-white sm:hidden"
      onClick={onToggle}
      type="button"
    >
      <span
        aria-hidden="true"
        className="flex h-3.5 w-4 flex-col justify-between"
      >
        <span className="h-px w-full bg-current" />
        <span className="h-px w-full bg-current" />
        <span className="h-px w-full bg-current" />
      </span>
      {label}
    </button>
  )
}

function OrbitDecorations({
  fullScreenMenu,
  isMobileMenuOpen,
}: OrbitDecorationsProps) {
  const fullScreenVisibilityClassName = fullScreenMenu ? 'sm:hidden' : ''

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute bottom-6 left-5 top-20 w-px bg-[linear-gradient(180deg,transparent_0%,rgba(244,239,231,0.38)_10%,rgba(244,239,231,0.38)_90%,transparent_100%)] transition-opacity sm:left-1/2 sm:right-auto sm:top-1/2 sm:h-px sm:w-[130%] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:bg-[linear-gradient(90deg,transparent_0%,rgba(244,239,231,0.38)_10%,rgba(244,239,231,0.38)_90%,transparent_100%)] sm:opacity-100 ${fullScreenVisibilityClassName} ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.28)] sm:block ${fullScreenVisibilityClassName}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.18)] sm:block ${fullScreenVisibilityClassName}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[20.6rem] w-[20.6rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.42)] bg-[radial-gradient(circle_at_center,rgba(26,19,18,0.2)_0%,rgba(10,8,8,0.08)_55%,rgba(10,8,8,0)_100%)] sm:block sm:h-[25.4rem] sm:w-[25.4rem] lg:h-116 lg:w-116 ${fullScreenVisibilityClassName}`}
      />
    </>
  )
}

function MoonLinkItem({
  fullScreenMenu,
  menuTone,
  moonLink,
  pathname,
}: MoonLinkItemProps) {
  const key = `${moonLink.angle}-${moonLink.label}`
  const sharedProps = {
    label: moonLink.label,
    phaseFill: moonLink.phaseFill,
    positionStyle: getMoonPositionStyle(moonLink.angle),
  }

  if (isActionMoonLink(moonLink)) {
    return (
      <MoonPhaseLink
        key={key}
        {...sharedProps}
        ariaLabel={moonLink.ariaLabel}
        layout={fullScreenMenu ? 'stacked' : 'responsive'}
        onClick={moonLink.onClick}
        tone={menuTone}
      />
    )
  }

  return (
    <MoonPhaseLink
      key={key}
      {...sharedProps}
      ariaLabel={moonLink.ariaLabel}
      isActive={pathname === moonLink.to}
      layout={fullScreenMenu ? 'stacked' : 'responsive'}
      tone={menuTone}
      to={moonLink.to}
    />
  )
}

function NavigationSurface({
  children,
  fullScreenMenu,
  hideClosedMobileMenu,
  homeLabel,
  homeLinkToneClasses,
  isMobileMenuOpen,
  lightDesktopHomeLinkClasses,
  lightDesktopMenuClasses,
  menuSurfaceClasses,
  mobileMenuId,
  showMobileHomeLink,
}: NavigationSurfaceProps) {
  const surfaceClassName = getNavigationSurfaceClassName({
    fullScreenMenu,
    isMobileMenuOpen,
    lightDesktopMenuClasses,
    menuSurfaceClasses,
  })
  const innerClassName = getNavigationSurfaceInnerClassName(fullScreenMenu)
  const homeLinkClassName = getHomeLinkClassName({
    fullScreenMenu,
    homeLinkToneClasses,
    lightDesktopHomeLinkClasses,
  })

  return (
    <div
      aria-hidden={hideClosedMobileMenu && !isMobileMenuOpen}
      className={surfaceClassName}
      id={mobileMenuId}
    >
      <div className={innerClassName}>
        {children}
        {showMobileHomeLink ? (
          <Link className={homeLinkClassName} to="/">
            {homeLabel}
          </Link>
        ) : null}
      </div>
    </div>
  )
}

export function MoonPhaseNavigation({
  fullScreenMenu = false,
  hideClosedMobileMenu = false,
  menuTone = 'dark',
  mobileMenuId = 'mobile-moon-path',
  mobileMenuOpen,
  showMobileHomeLink = false,
  mobileTrigger = 'internal',
}: MoonPhaseNavigationProps = {}) {
  const intl = useIntl()
  const { pathname } = useLocation()
  const { toggleLocale } = useLanguage()
  const [internalMobileMenuOpen, setInternalMobileMenuOpen] = useState(false)
  const isMobileMenuOpen = mobileMenuOpen ?? internalMobileMenuOpen
  const choosePathLabel = intl.formatMessage({ id: 'moon.choosePath' })
  const moonLinks = buildMoonLinks({ intl, toggleLocale })

  return (
    <nav
      aria-label={choosePathLabel}
      className={`pointer-events-auto flex w-auto flex-col items-start justify-start ${fullScreenMenu ? `absolute left-0 top-0 h-0 w-0 ${getFullScreenMenuPositionClassName(menuTone)}` : 'relative sm:h-[29.15rem] sm:w-[29.15rem] sm:items-center sm:justify-center sm:p-0 lg:h-152 lg:w-152'}`}
    >
      <MobileMenuTrigger
        controlsId={mobileMenuId}
        isOpen={isMobileMenuOpen}
        label={choosePathLabel}
        mobileTrigger={mobileTrigger}
        onToggle={() => {
          setInternalMobileMenuOpen((currentValue) => !currentValue)
        }}
      />
      <p
        className={`absolute left-1/2 top-[calc(50%-.9rem)] hidden -translate-x-1/2 text-[0.55rem] uppercase tracking-[0.35em] text-white/60 sm:block ${fullScreenMenu ? 'sm:hidden' : ''}`}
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
      >
        <div
          className={`flex flex-col items-start gap-4 ${fullScreenMenu ? 'sm:gap-5' : 'sm:contents'}`}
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
