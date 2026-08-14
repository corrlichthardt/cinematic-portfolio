import { FaGithub, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6'
import { SocialIconLink } from '../../atoms/SocialIconLink'
import type { SocialLink, SocialRailProps } from './types'
import { useIntl } from 'react-intl'

const socialLinks: readonly SocialLink[] = [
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

export function SocialRail({ mobilePlacement = 'rail' }: SocialRailProps) {
  const intl = useIntl()
  const placementClassNames = {
    bottom:
      'absolute bottom-6 left-5 right-5 z-10 flex flex-row items-center gap-3 sm:bottom-auto sm:left-6 sm:right-auto sm:top-1/2 sm:-translate-y-1/2 sm:flex-col sm:gap-4 lg:left-8',
    inline:
      'relative z-10 flex flex-row items-center gap-3 sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2 sm:flex-col sm:gap-4 lg:left-8',
    rail: 'absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4 sm:left-6 sm:right-auto lg:left-8',
  } as const
  const placementClassName = placementClassNames[mobilePlacement]

  return (
    <aside
      aria-label={intl.formatMessage({ id: 'social.label' })}
      className={placementClassName}
    >
      <div
        aria-hidden="true"
        className="hidden h-16 w-px bg-white/20 sm:block"
      />
      <div className="flex flex-row items-center gap-3 sm:flex-col">
        {socialLinks.map((link) => (
          <SocialIconLink
            key={link.label}
            href={link.href}
            label={link.label}
            icon={link.icon}
          />
        ))}
      </div>
      <span className="hidden rotate-180 text-[0.55rem] uppercase tracking-[0.45em] text-white/55 [writing-mode:vertical-rl] sm:block">
        {intl.formatMessage({ id: 'social.follow' })}
      </span>
    </aside>
  )
}
