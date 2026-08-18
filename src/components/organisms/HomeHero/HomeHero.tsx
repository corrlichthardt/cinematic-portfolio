import { useIntl } from 'react-intl'
import { HeroHeading } from '../../molecules/HeroHeading'
import { MoonPhaseNavigation } from '../../molecules/MoonPhaseNavigation'
import { SidePageLinks } from '../../molecules/SidePageLinks'
import { SocialRail } from '../../molecules/SocialRail'

export function HomeHero() {
  const intl = useIntl()

  return (
    <main
      className="hero-background relative isolate h-svh overflow-hidden bg-ink text-white md:min-h-screen md:h-auto"
      aria-label={intl.formatMessage({ id: 'hero.ariaLabel' })}
    >
      <SidePageLinks />
      <div className="pointer-events-none absolute left-0 top-0 z-[60] flex justify-start px-5 py-4 [@media_(min-width:768px)_and_(min-height:851px)]:inset-x-0 [@media_(min-width:768px)_and_(min-height:851px)]:left-0 [@media_(min-width:768px)_and_(min-height:851px)]:top-[45%] [@media_(min-width:768px)_and_(min-height:851px)]:-translate-y-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:justify-center [@media_(min-width:768px)_and_(min-height:851px)]:px-4 [@media_(min-width:768px)_and_(min-height:851px)]:py-0">
        <MoonPhaseNavigation showMobileSocialLinks />
      </div>

      <section className="relative flex h-full items-end px-5 pb-5 pt-32 md:min-h-screen md:px-8 md:py-10 lg:px-12 lg:py-12">
        <div className="uppercase mx-auto flex w-full max-w-7xl flex-col gap-4 md:gap-8 lg:justify-end">
          <HeroHeading title={intl.formatMessage({ id: 'hero.title' })} />
          <SocialRail mobilePlacement="inline" />
        </div>
      </section>
    </main>
  )
}
