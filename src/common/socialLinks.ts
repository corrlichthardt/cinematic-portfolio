import { FaGithub, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6'
import type { IconType } from 'react-icons'

export type SocialLink = {
  href: string
  label: string
  icon: IconType
}

export const socialLinks: readonly SocialLink[] = [
  {
    href: 'https://www.instagram.com/artofcorr/',
    label: 'Instagram',
    icon: FaInstagram,
  },
  {
    href: 'https://www.youtube.com/@theartofcorr',
    label: 'YouTube',
    icon: FaYoutube,
  },
  {
    href: 'https://www.tiktok.com/@artofcorr',
    label: 'TikTok',
    icon: FaTiktok,
  },
  {
    href: 'https://github.com/corrlichthardt',
    label: 'GitHub',
    icon: FaGithub,
  },
]
