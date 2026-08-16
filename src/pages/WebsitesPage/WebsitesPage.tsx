import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'
import therapieWoodImage from '../../assets/websites/website-1.jpg'
import nmlaImage from '../../assets/websites/website-2.jpg'
import type { WebsiteShowcase } from './types'

const websiteShowcases: readonly WebsiteShowcase[] = [
  {
    titleMessageId: 'page.portfolio.therapieWood.title',
    descriptionMessageId: 'page.portfolio.therapieWood.description',
    imageAltMessageId: 'page.portfolio.therapieWood.imageAlt',
    imageSrc: therapieWoodImage,
    url: 'https://www.therapiewood.de/',
    highlights: [
      'page.portfolio.therapieWood.highlight1',
      'page.portfolio.therapieWood.highlight2',
    ],
  },
  {
    titleMessageId: 'page.portfolio.nmla.title',
    descriptionMessageId: 'page.portfolio.nmla.description',
    imageAltMessageId: 'page.portfolio.nmla.imageAlt',
    imageSrc: nmlaImage,
    url: 'https://nmla.de/',
    highlights: ['page.portfolio.nmla.highlight1'],
  },
] as const

export function WebsitesPage() {
  const intl = useIntl()

  return (
    <main className="min-h-screen bg-white text-ink">
      <div className="relative flex min-h-screen w-full flex-col bg-white">
        <SidePageLinks tone="dark" />
        <PageHeader
          className="border-b border-black bg-white"
          eyebrowMessageId="page.portfolio.eyebrow"
          isInverted
          logoVariant="default"
          navigationMenuTone="light"
          titleMessageId="page.portfolio.title"
        />
        <section
          aria-label={intl.formatMessage({
            id: 'page.portfolio.showcaseLabel',
          })}
          className="mx-auto w-full max-w-[92rem] px-5 py-12 text-black sm:px-8 lg:px-12 lg:py-18"
        >
          <p className="text-center text-[0.55rem] uppercase tracking-[0.45em] text-black/80">
            {intl.formatMessage({ id: 'page.portfolio.description' })}
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {websiteShowcases.map((showcase) => (
              <article
                className="flex min-h-[26rem] flex-col justify-between border border-black/15 bg-white"
                key={showcase.url}
              >
                <img
                  alt={intl.formatMessage({ id: showcase.imageAltMessageId })}
                  className="aspect-[16/9] w-full border-b border-black/15 object-cover"
                  loading="lazy"
                  src={showcase.imageSrc}
                />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-[0.55rem] uppercase tracking-[0.45em] text-black/55">
                      {intl.formatMessage({ id: 'page.portfolio.cardLabel' })}
                    </p>
                    <h2 className="mt-6 text-4xl uppercase text-black sm:text-5xl">
                      {intl.formatMessage({ id: showcase.titleMessageId })}
                    </h2>
                    <p className="mt-6 max-w-2xl text-sm leading-7 tracking-normal text-black/72">
                      {intl.formatMessage({
                        id: showcase.descriptionMessageId,
                      })}
                    </p>
                    <ul className="mt-8 grid gap-3">
                      {showcase.highlights.map((highlightMessageId) => (
                        <li
                          className="border-t border-black/12 pt-3 text-[0.55rem] uppercase tracking-[0.32em] text-black/75"
                          key={highlightMessageId}
                        >
                          {intl.formatMessage({ id: highlightMessageId })}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    className="mt-10 inline-flex w-fit text-[0.55rem] uppercase tracking-[0.42em] text-black underline underline-offset-6 transition hover:text-black/60"
                    href={showcase.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {intl.formatMessage({ id: 'page.portfolio.openWebsite' })}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <ScrollToTopButton />
    </main>
  )
}
