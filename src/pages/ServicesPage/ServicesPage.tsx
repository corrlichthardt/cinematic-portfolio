import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'
import type { MoonPhaseIconProps, ServiceItem } from './types'

const serviceItems: readonly ServiceItem[] = [
  {
    titleMessageId: 'page.services.item1',
    descriptionMessageId: 'page.services.item1.description',
    phaseFill: 'linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)',
  },
  {
    titleMessageId: 'page.services.item2',
    descriptionMessageId: 'page.services.item2.description',
    phaseFill:
      'radial-gradient(circle at 78% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
  },
  {
    titleMessageId: 'page.services.item3',
    descriptionMessageId: 'page.services.item3.description',
    phaseFill: '#f4efe7',
  },
  {
    titleMessageId: 'page.services.item4',
    descriptionMessageId: 'page.services.item4.description',
    phaseFill:
      'radial-gradient(circle at 72% 50%, #f4efe7 0 48%, transparent 49%), #0d0a0a',
  },
  {
    titleMessageId: 'page.services.item5',
    descriptionMessageId: 'page.services.item5.description',
    phaseFill: 'linear-gradient(90deg, #0d0a0a 50%, #f4efe7 50%)',
  },
  {
    titleMessageId: 'page.services.item6',
    descriptionMessageId: 'page.services.item6.description',
    phaseFill:
      'radial-gradient(circle at 22% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
  },
] as const

function MoonPhaseIcon({ phaseFill }: MoonPhaseIconProps) {
  return (
    <span
      aria-hidden="true"
      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-black/72 shadow-[0_0_24px_rgba(0,0,0,0.35)]"
    >
      <span
        className="h-9 w-9 rounded-full"
        style={{
          background: phaseFill,
          boxShadow: '0 0 0 1px rgba(244, 239, 231, 0.32)',
        }}
      />
    </span>
  )
}

export function ServicesPage() {
  const intl = useIntl()

  return (
    <main className="min-h-screen bg-[#050505] text-ivory">
      <div className="relative flex min-h-screen w-full flex-col bg-black shadow-hero">
        <SidePageLinks />
        <PageHeader
          eyebrowMessageId="page.services.eyebrow"
          titleMessageId="page.services.title"
        />
        <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 lg:px-12">
          <p className="text-center text-[0.55rem] uppercase tracking-[0.45em] text-white/80">
            {intl.formatMessage({ id: 'page.services.description' })}
          </p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {serviceItems.map((service) => (
              <li
                key={service.titleMessageId}
                className="flex min-h-72 flex-col items-start border border-white/10 bg-white/5 p-6 text-white/75 sm:p-8"
              >
                <MoonPhaseIcon phaseFill={service.phaseFill} />
                <h2 className="mt-8 text-[0.66rem] uppercase tracking-[0.45em] text-white">
                  {intl.formatMessage({ id: service.titleMessageId })}
                </h2>
                <p className="mt-5 text-sm leading-7 tracking-normal text-white/68">
                  {intl.formatMessage({ id: service.descriptionMessageId })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ScrollToTopButton />
    </main>
  )
}
