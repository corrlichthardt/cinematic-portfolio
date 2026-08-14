import type { IconType } from 'react-icons'

export type SocialLink = {
  href: string
  label: string
  icon: IconType
}

export type SocialRailProps = {
  mobilePlacement?: 'rail' | 'inline' | 'bottom'
}
