import { useIntl } from 'react-intl'
import { Link } from 'react-router-dom'
import type { BrandLogoProps } from './types'
import logo from '../../../assets/logo.svg'
import logoInverse from '../../../assets/logo-inverse.svg'

export function BrandLogo({
  alt,
  className,
  variant = 'default',
}: BrandLogoProps) {
  const intl = useIntl()
  const logoSource = variant === 'inverse' ? logoInverse : logo

  return (
    <Link
      aria-label={intl.formatMessage({ id: 'brand.homeAria' })}
      className={`block ${className ?? ''}`}
      to="/"
    >
      <img
        alt={alt ?? intl.formatMessage({ id: 'brand.logoAlt' })}
        className="h-12 w-auto object-contain sm:h-14 lg:h-16"
        src={logoSource}
      />
    </Link>
  )
}
