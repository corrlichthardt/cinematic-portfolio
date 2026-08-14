import { Link } from 'react-router-dom'
import type { SideLabelLinkProps } from './types'

export function SideLabelLink({
  isActive = false,
  to,
  label,
  tone = 'light',
}: SideLabelLinkProps) {
  const colorClassName = isActive
    ? 'text-gold focus-visible:outline-gold'
    : tone === 'dark'
      ? 'text-black/65 hover:text-black focus-visible:outline-black'
      : 'text-white/65 hover:text-gold focus-visible:outline-gold'

  return (
    <Link
      aria-current={isActive ? 'page' : undefined}
      className={`text-[0.6rem] uppercase tracking-[0.45em] transition focus-visible:outline-2 focus-visible:outline-offset-4 ${colorClassName}`}
      to={to}
    >
      {label}
    </Link>
  )
}
