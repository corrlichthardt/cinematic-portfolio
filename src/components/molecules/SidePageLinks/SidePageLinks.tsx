import { SideLabelLink } from '../../atoms/SideLabelLink'
import type { SidePageLink, SidePageLinksProps } from './types'
import { useIntl } from 'react-intl'
import { useLocation } from 'react-router-dom'
import { sideNavigationRoutes } from '../../../router/navigation'

export function SidePageLinks({
  className,
  tone = 'light',
}: SidePageLinksProps) {
  const intl = useIntl()
  const { pathname } = useLocation()

  if (pathname === '/photography' || pathname === '/videography') {
    return null
  }

  const pageLinks: readonly SidePageLink[] = sideNavigationRoutes.map(
    (route) => ({
      isActive: pathname === route.path,
      to: route.path,
      label: intl.formatMessage({ id: route.labelId }),
    }),
  )

  return (
    <aside
      aria-label={intl.formatMessage({ id: 'side.pageLinksLabel' })}
      className={`absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-10 md:right-6 md:flex lg:right-8 ${className ?? ''}`}
    >
      {pageLinks.map((link) => (
        <div key={link.label} className="[writing-mode:vertical-rl]">
          <SideLabelLink
            isActive={link.isActive}
            to={link.to}
            label={link.label}
            tone={tone}
          />
        </div>
      ))}
    </aside>
  )
}
