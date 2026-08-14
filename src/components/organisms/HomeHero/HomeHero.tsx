import { useIntl } from 'react-intl'
import { HeroHeading } from '../../molecules/HeroHeading'
import { MoonPhaseNavigation } from '../../molecules/MoonPhaseNavigation'
import { SidePageLinks } from '../../molecules/SidePageLinks'
import { SocialRail } from '../../molecules/SocialRail'

export function HomeHero() {
  const intl = useIntl()

  return (
    <main
      className="hero-background relative isolate h-svh overflow-hidden bg-ink text-white sm:min-h-screen sm:h-auto"
      aria-label={intl.formatMessage({ id: 'hero.ariaLabel' })}
    >
      <SidePageLinks />
      <div className="pointer-events-none absolute left-5 top-5 z-10 flex justify-start sm:inset-x-0 sm:left-0 sm:top-[45%] sm:-translate-y-1/2 sm:justify-center sm:px-4">
        <MoonPhaseNavigation />
      </div>

      <section className="relative flex h-full items-end px-5 pb-5 pt-32 sm:min-h-screen sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="uppercase mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-8 lg:justify-end">
          <HeroHeading title={intl.formatMessage({ id: 'hero.title' })} />
          <SocialRail mobilePlacement="inline" />
        </div>
      </section>
    </main>
  )
}
