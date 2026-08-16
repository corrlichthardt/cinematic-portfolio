import { useState } from 'react'
import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'
import { SocialRail } from '../../components/molecules/SocialRail'
import { contactEmail, contactFormEndpoint } from '../../common/constants'

type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error'

type ContactFormSubmitEvent = {
  currentTarget: HTMLFormElement
  preventDefault: () => void
}

export function ContactPage() {
  const intl = useIntl()
  const [formStatus, setFormStatus] = useState<ContactFormStatus>('idle')
  const isSubmitting = formStatus === 'submitting'

  async function handleSubmit(event: ContactFormSubmitEvent) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setFormStatus('submitting')

    try {
      const response = await fetch(contactFormEndpoint, {
        body: formData,
        headers: {
          Accept: 'application/json',
        },
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Contact form submission failed')
      }

      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-[#050505] text-ivory">
      <div className="relative flex min-h-screen w-full flex-col bg-black shadow-hero">
        <SocialRail mobilePlacement="bottom" />
        <SidePageLinks />
        <PageHeader
          eyebrowMessageId="page.contact.eyebrow"
          titleMessageId="page.contact.title"
        />
        <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 pb-28 pt-12 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.92fr)] lg:px-12">
          <form
            action={contactFormEndpoint}
            aria-label={intl.formatMessage({ id: 'page.contact.formLabel' })}
            className="order-2 grid gap-5 lg:order-1"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input
              aria-hidden="true"
              autoComplete="off"
              className="hidden"
              name="_gotcha"
              tabIndex={-1}
              type="text"
            />
            <label className="grid gap-2 text-[0.58rem] uppercase tracking-[0.38em] text-white/68">
              {intl.formatMessage({ id: 'page.contact.nameLabel' })}
              <input
                className="min-h-13 border border-white/16 bg-white/5 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-white/28 focus:border-white/55"
                name="name"
                required
                type="text"
              />
            </label>

            <label className="grid gap-2 text-[0.58rem] uppercase tracking-[0.38em] text-white/68">
              {intl.formatMessage({ id: 'page.contact.emailLabel' })}
              <input
                className="min-h-13 border border-white/16 bg-white/5 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-white/28 focus:border-white/55"
                name="email"
                required
                type="email"
              />
            </label>

            <label className="grid gap-2 text-[0.58rem] uppercase tracking-[0.38em] text-white/68">
              {intl.formatMessage({ id: 'page.contact.projectLabel' })}
              <input
                className="min-h-13 border border-white/16 bg-white/5 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-white/28 focus:border-white/55"
                name="project"
                type="text"
              />
            </label>

            <label className="grid gap-2 text-[0.58rem] uppercase tracking-[0.38em] text-white/68">
              {intl.formatMessage({ id: 'page.contact.messageLabel' })}
              <textarea
                className="min-h-40 resize-y border border-white/16 bg-white/5 px-4 py-3 text-sm normal-case leading-7 tracking-normal text-white outline-none transition placeholder:text-white/28 focus:border-white/55"
                name="message"
                required
              />
            </label>

            <button
              className="mt-2 w-fit border border-white/30 bg-white px-6 py-3 text-[0.58rem] uppercase tracking-[0.36em] text-black transition hover:bg-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {intl.formatMessage({
                id: isSubmitting
                  ? 'page.contact.submittingLabel'
                  : 'page.contact.submitLabel',
              })}
            </button>

            {formStatus === 'success' || formStatus === 'error' ? (
              <p
                className={`text-sm leading-7 tracking-normal ${formStatus === 'success' ? 'text-white/72' : 'text-gold'}`}
                role="status"
              >
                {intl.formatMessage({
                  id:
                    formStatus === 'success'
                      ? 'page.contact.successMessage'
                      : 'page.contact.errorMessage',
                })}
              </p>
            ) : null}
          </form>

          <aside className="order-1 pl-0 text-white lg:order-2 lg:border-l lg:border-white/14 lg:pl-12">
            <p className="text-[0.55rem] uppercase tracking-[0.45em] text-white/60">
              {intl.formatMessage({ id: 'page.contact.description' })}
            </p>
            <h2 className="mt-8 max-w-lg text-4xl uppercase text-ivory sm:text-5xl">
              {intl.formatMessage({ id: 'page.contact.ctaTitle' })}
            </h2>
            <p className="mt-8 text-sm leading-7 tracking-normal text-white/68">
              {intl.formatMessage({ id: 'page.contact.ctaCopy' })}
            </p>
            <a
              className="mt-8 inline-flex text-sm font-semibold tracking-[0.12em] text-white underline underline-offset-8 transition hover:text-gold"
              href={`mailto:${contactEmail}`}
            >
              {contactEmail}
            </a>
          </aside>
        </section>
      </div>
      <ScrollToTopButton />
    </main>
  )
}
