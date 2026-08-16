import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'

const aboutPortrait = new URL(
  '../../assets/about-portrait.jpg',
  import.meta.url,
).href

export function AboutPage() {
  const intl = useIntl()

  return (
    <main className="min-h-screen bg-[#050505] text-ivory lg:h-screen lg:overflow-hidden">
      <div className="relative flex min-h-screen w-full flex-col bg-black shadow-hero lg:h-screen lg:min-h-0">
        <SidePageLinks />
        <PageHeader
          eyebrowMessageId="page.about.eyebrow"
          titleMessageId="page.about.title"
        />
        <section className="grid flex-1 overflow-hidden lg:h-[calc(100vh-6rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="relative min-h-[24rem] lg:min-h-0">
            <img
              alt={intl.formatMessage({ id: 'page.about.imageAlt' })}
              className="h-full w-full object-cover object-[center_38%]"
              decoding="async"
              fetchPriority="high"
              loading="eager"
              src={aboutPortrait}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_42%,rgba(0,0,0,0.9)_100%)] lg:bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.2)_52%,rgba(0,0,0,1)_100%)]"
            />
          </div>

          <div className="relative z-10 -mt-28 flex items-center bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000_4rem,#000_100%)] px-5 pb-10 pt-20 sm:-mt-36 sm:px-8 sm:pt-24 lg:mt-0 lg:bg-black lg:px-14 lg:py-10">
            <div className="max-w-3xl lg:absolute lg:left-[-4rem] lg:right-14 lg:top-1/2 lg:-translate-y-1/2">
              <p className="text-[0.55rem] uppercase tracking-[0.45em] text-white/55">
                {intl.formatMessage({ id: 'page.about.introLabel' })}
              </p>
              <div className="mt-7 grid gap-5 text-base leading-8 tracking-normal text-white/78 sm:text-lg sm:leading-9 lg:text-base lg:leading-8 xl:text-lg xl:leading-9">
                <p>{intl.formatMessage({ id: 'page.about.paragraph1' })}</p>
                <p>{intl.formatMessage({ id: 'page.about.paragraph2' })}</p>
                <p>{intl.formatMessage({ id: 'page.about.paragraph3' })}</p>
                <p>{intl.formatMessage({ id: 'page.about.paragraph4' })}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <ScrollToTopButton />
    </main>
  )
}
