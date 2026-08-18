import { Link } from 'react-router-dom'
import { socialLinks } from '../../../common/socialLinks'
import { MoonPhaseLink } from '../../atoms/MoonPhaseLink'
import { SocialIconLink } from '../../atoms/SocialIconLink'
import type {
  MobileMenuTriggerProps,
  MoonLinkItemProps,
  NavigationSurfaceProps,
  OrbitDecorationsProps,
} from './types'
import {
  getHomeLinkClassName,
  getMoonPositionStyle,
  getNavigationSurfaceClassName,
  getNavigationSurfaceInnerClassName,
  isActionMoonLink,
} from './utils/moonPhaseNavigationUtils'

export function MobileMenuTrigger({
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
      className="relative z-[60] inline-flex self-start items-center gap-3 border border-white/20 bg-black/45 px-4 py-3 text-left text-[0.58rem] uppercase tracking-[0.32em] text-white/80 shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition hover:border-gold hover:text-white [@media_(min-width:768px)_and_(min-height:851px)]:hidden"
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

export function OrbitDecorations({
  fullScreenMenu,
  isMobileMenuOpen,
}: OrbitDecorationsProps) {
  const fullScreenVisibilityClassName = fullScreenMenu ? 'md:hidden' : ''

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute bottom-6 left-5 top-20 w-px bg-[linear-gradient(180deg,transparent_0%,rgba(244,239,231,0.38)_10%,rgba(244,239,231,0.38)_90%,transparent_100%)] transition-opacity [@media_(min-width:768px)_and_(min-height:851px)]:left-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:right-auto [@media_(min-width:768px)_and_(min-height:851px)]:top-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:h-px [@media_(min-width:768px)_and_(min-height:851px)]:w-[130%] [@media_(min-width:768px)_and_(min-height:851px)]:-translate-x-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:-translate-y-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:bg-[linear-gradient(90deg,transparent_0%,rgba(244,239,231,0.38)_10%,rgba(244,239,231,0.38)_90%,transparent_100%)] [@media_(min-width:768px)_and_(min-height:851px)]:opacity-100 ${fullScreenVisibilityClassName} ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.28)] [@media_(min-width:768px)_and_(min-height:851px)]:block ${fullScreenVisibilityClassName}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.18)] [@media_(min-width:768px)_and_(min-height:851px)]:block ${fullScreenVisibilityClassName}`}
      />
      <div
        className={`absolute left-1/2 top-1/2 hidden h-[20.6rem] w-[20.6rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,239,231,0.42)] bg-[radial-gradient(circle_at_center,rgba(26,19,18,0.2)_0%,rgba(10,8,8,0.08)_55%,rgba(10,8,8,0)_100%)] [@media_(min-width:768px)_and_(min-height:851px)]:block [@media_(min-width:768px)_and_(min-height:851px)]:h-[25.4rem] [@media_(min-width:768px)_and_(min-height:851px)]:w-[25.4rem] lg:h-116 lg:w-116 [@media_(max-height:850px)]:lg:h-[20.6rem] [@media_(max-height:850px)]:lg:w-[20.6rem] ${fullScreenVisibilityClassName}`}
      />
    </>
  )
}

export function MoonLinkItem({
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

function MobileSocialLinks({ className }: { className: string }) {
  return (
    <div className={className}>
      {socialLinks.map((link) => (
        <SocialIconLink
          key={link.label}
          href={link.href}
          label={link.label}
          icon={link.icon}
        />
      ))}
    </div>
  )
}

export function NavigationSurface({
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
  showMobileSocialLinks,
}: NavigationSurfaceProps) {
  const surfaceClassName = getNavigationSurfaceClassName({
    fullScreenMenu,
    isMobileMenuOpen,
    lightDesktopMenuClasses,
    menuSurfaceClasses,
  })
  const showFixedMobileSocialFooter = showMobileSocialLinks && !fullScreenMenu
  const innerClassName = getNavigationSurfaceInnerClassName({
    fullScreenMenu,
    hasMobileFooter: showFixedMobileSocialFooter,
  })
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
        {showMobileSocialLinks && !showFixedMobileSocialFooter ? (
          <MobileSocialLinks className="flex items-center gap-3 [@media_(min-width:768px)_and_(min-height:851px)]:hidden" />
        ) : null}
      </div>
      {showFixedMobileSocialFooter ? (
        <MobileSocialLinks className="absolute bottom-5 left-5 z-10 flex items-center gap-3 [@media_(min-width:768px)_and_(min-height:851px)]:hidden" />
      ) : null}
    </div>
  )
}
