import { useIntl } from 'react-intl'
import { Link } from 'react-router-dom'
import { MoonPhaseNavigation } from '../MoonPhaseNavigation'
import type { PageHeaderProps } from './types'
import { useState } from 'react'
import logo from '../../../assets/logo.svg'
import logoInverse from '../../../assets/logo-inverse.svg'

export function PageHeader({
  eyebrowMessageId,
  titleMessageId,
  className,
  isInverted = false,
  titleClassName,
  eyebrowClassName,
  linkClassName,
  logoVariant = 'inverse',
  navigationMenuTone = 'dark',
}: PageHeaderProps) {
  const intl = useIntl()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const titleColorClassName = isInverted ? 'text-black' : 'text-white'
  const homeLinkColorClassName = isInverted
    ? 'text-black hover:text-black/65'
    : 'text-white/78 hover:text-white'
  const logoSource = logoVariant === 'inverse' ? logoInverse : logo

  return (
    <header
      className={`relative z-[70] flex min-h-20 items-center justify-between gap-4 border-b border-black bg-black px-5 py-4 text-center sm:px-8 lg:px-12 ${className ?? ''}`}
    >
      <button
        aria-controls="header-mobile-moon-path"
        aria-expanded={isMobileMenuOpen}
        aria-label={intl.formatMessage({ id: 'moon.choosePath' })}
        className={`relative z-30 block cursor-pointer border-0 bg-transparent p-0 ${linkClassName ?? ''}`}
        onClick={() => {
          setIsMobileMenuOpen((currentValue) => !currentValue)
        }}
        type="button"
      >
        <img
          alt={intl.formatMessage({ id: 'brand.logoAlt' })}
          className="h-12 w-auto object-contain"
          src={logoSource}
        />
      </button>
      <div>
        <MoonPhaseNavigation
          fullScreenMenu
          hideClosedMobileMenu
          menuTone={navigationMenuTone}
          mobileMenuId="header-mobile-moon-path"
          mobileMenuOpen={isMobileMenuOpen}
          showMobileHomeLink
          mobileTrigger="external"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 min-w-0 -translate-x-1/2 -translate-y-1/2">
        <span className={`sr-only ${eyebrowClassName ?? ''}`}>
          {intl.formatMessage({ id: eyebrowMessageId })}
        </span>
        <Link
          aria-label={`${intl.formatMessage({ id: titleMessageId })} - ${intl.formatMessage({ id: 'page.backHome' })}`}
          className="block"
          to="/"
        >
          <h1
            className={`text-[0.72rem] font-normal uppercase md:text-sm ${titleColorClassName} ${titleClassName ?? ''}`}
          >
            {intl.formatMessage({ id: titleMessageId })}
          </h1>
        </Link>
      </div>
      <Link
        className={`hidden justify-self-end text-[0.55rem] uppercase tracking-[0.32em] transition md:block ${homeLinkColorClassName}`}
        to="/"
      >
        {intl.formatMessage({ id: 'page.backHome' })}
      </Link>
    </header>
  )
}
