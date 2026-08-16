import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'

export function ShopPage() {
  const intl = useIntl()

  return (
    <main className="min-h-screen bg-white text-ink">
      <div className="relative flex min-h-screen w-full flex-col bg-white">
        <SidePageLinks tone="dark" />
        <PageHeader
          className="border-b border-black bg-white"
          eyebrowMessageId="page.shop.eyebrow"
          isInverted
          logoVariant="default"
          navigationMenuTone="light"
          titleMessageId="page.shop.title"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12">
          <p className="text-center text-[0.55rem] uppercase tracking-[0.45em] text-black/80">
            {intl.formatMessage({ id: 'page.shop.comingSoon' })}
          </p>
        </div>
      </div>
      <ScrollToTopButton />
    </main>
  )
}
