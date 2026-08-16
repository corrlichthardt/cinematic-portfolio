import { socialLinks } from '../../../common/socialLinks'
import { SocialIconLink } from '../../atoms/SocialIconLink'
import type { SocialRailProps } from './types'
import { useIntl } from 'react-intl'

export function SocialRail({ mobilePlacement = 'rail' }: SocialRailProps) {
  const intl = useIntl()
  const placementClassNames = {
    bottom:
      'absolute bottom-6 left-5 right-5 z-10 flex flex-row items-center gap-3 md:bottom-auto md:left-6 md:right-auto md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-4 lg:left-8',
    inline:
      'relative z-10 flex flex-row items-center gap-3 md:absolute md:left-6 md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-4 lg:left-8',
    rail: 'absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4 md:left-6 md:right-auto lg:left-8',
  } as const
  const placementClassName = placementClassNames[mobilePlacement]

  return (
    <aside
      aria-label={intl.formatMessage({ id: 'social.label' })}
      className={placementClassName}
    >
      <div
        aria-hidden="true"
        className="hidden h-16 w-px bg-white/20 md:block"
      />
      <div className="flex flex-row items-center gap-3 md:flex-col">
        {socialLinks.map((link) => (
          <SocialIconLink
            key={link.label}
            href={link.href}
            label={link.label}
            icon={link.icon}
          />
        ))}
      </div>
      <span className="hidden rotate-180 text-[0.55rem] uppercase tracking-[0.45em] text-white/55 [writing-mode:vertical-rl] md:block">
        {intl.formatMessage({ id: 'social.follow' })}
      </span>
    </aside>
  )
}
