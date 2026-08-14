import type { BrandLogoProps } from '../../atoms/BrandLogo'

export type PageHeaderProps = {
  eyebrowMessageId: string
  titleMessageId: string
  className?: string
  isInverted?: boolean
  titleClassName?: string
  eyebrowClassName?: string
  linkClassName?: string
  logoVariant?: BrandLogoProps['variant']
  navigationMenuTone?: 'dark' | 'light' | 'lightOnDesktop'
}
