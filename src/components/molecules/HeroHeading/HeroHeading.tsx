import { Eyebrow } from '../../atoms/Eyebrow'
import type { HeroHeadingProps } from './types'
import { useIntl } from 'react-intl'

export function HeroHeading({ title }: HeroHeadingProps) {
  const intl = useIntl()

  return (
    <div className="flex w-full flex-col gap-3 md:gap-8">
      <div className="flex flex-col items-start gap-2 md:hidden">
        <p className="text-left text-[0.55rem] uppercase tracking-[0.45em] text-white/80">
          {intl.formatMessage({ id: 'hero.eyebrow.visual' })}
        </p>
        <span
          aria-hidden="true"
          className="mt-1 h-px w-10 bg-gold opacity-80"
        />
      </div>
      <div className="hidden w-full items-end justify-between gap-6 [@media_(min-width:1450px)]:flex">
        <Eyebrow
          label={intl.formatMessage({ id: 'hero.eyebrow.world' })}
          detail={intl.formatMessage({ id: 'hero.eyebrow.worldDetail' })}
        />
        <Eyebrow
          label={intl.formatMessage({ id: 'hero.eyebrow.visual' })}
          detail={intl.formatMessage({ id: 'hero.eyebrow.visualDetail' })}
          align="center"
        />
      </div>

      <div className="flex items-center justify-end">
        <span
          aria-hidden="true"
          className="mb-6 hidden h-px w-10 bg-gold opacity-80 [@media_(min-width:1450px)]:block"
        />
      </div>

      <h1 className="font-brand-name text-[clamp(4.2rem,12vw,9.5rem)] leading-[0.82] tracking-[0.02em] text-ivory drop-shadow-[0_6px_25px_rgba(0,0,0,0.55)] sm:pl-0 md:pl-8 [@media_(min-width:1450px)]:pl-0">
        {title}
      </h1>
    </div>
  )
}
