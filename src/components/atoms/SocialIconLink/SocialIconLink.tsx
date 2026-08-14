import type { SocialIconLinkProps } from './types'

export function SocialIconLink({
  href,
  label,
  icon: Icon,
}: SocialIconLinkProps) {
  return (
    <a
      aria-label={label}
      className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white/80 transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      href={href}
      target="_blank"
    >
      <Icon
        aria-hidden="true"
        className="h-3.5 w-3.5 transition group-hover:scale-110"
      />
    </a>
  )
}
