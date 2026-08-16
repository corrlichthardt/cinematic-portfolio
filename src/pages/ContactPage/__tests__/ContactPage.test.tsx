import { fireEvent, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { contactEmail, contactFormEndpoint } from '../../../common/constants'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { ContactPage } from '..'

describe('ContactPage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the contact page', () => {
    renderWithProviders(<ContactPage />, { initialEntries: ['/contact'] })

    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass(
      'text-gold',
    )
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
    expect(
      screen.queryByRole('link', { name: 'Photography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/artofcorr/',
    )
    expect(screen.getByRole('link', { name: 'YouTube' })).toHaveAttribute(
      'href',
      'https://www.youtube.com/@theartofcorr',
    )
    expect(screen.getByLabelText('Social media links')).toHaveClass(
      'bottom-6',
      'md:top-1/2',
    )
    expect(screen.getByRole('form', { name: 'Contact form' })).toHaveClass(
      'order-2',
      'lg:order-1',
    )
    expect(screen.getByRole('form', { name: 'Contact form' })).toHaveAttribute(
      'action',
      contactFormEndpoint,
    )
    expect(screen.getByRole('form', { name: 'Contact form' })).toHaveAttribute(
      'method',
      'POST',
    )
    expect(document.querySelector('input[name="_gotcha"]')).toHaveClass(
      'hidden',
    )
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeRequired()
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'type',
      'email',
    )
    expect(screen.getByRole('textbox', { name: 'Message' })).toBeRequired()
    expect(
      screen.getByRole('button', { name: 'Send inquiry' }),
    ).toBeInTheDocument()
    expect(
      screen
        .getByRole('heading', { name: 'Start the story here' })
        .closest('aside'),
    ).toHaveClass('order-1', 'lg:order-2', 'lg:border-l')
    expect(
      screen
        .getByRole('heading', { name: 'Start the story here' })
        .closest('aside'),
    ).not.toHaveClass('border-l')
    expect(screen.getByRole('link', { name: contactEmail })).toHaveAttribute(
      'href',
      `mailto:${contactEmail}`,
    )
  })

  it('submits the form without leaving the page', async () => {
    const fetchSpy = vi.spyOn(window, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
    )
    renderWithProviders(<ContactPage />, { initialEntries: ['/contact'] })

    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), {
      target: { value: 'Corrina' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'hello@example.com' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), {
      target: { value: 'Hello from the form' },
    })
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }))

    expect(screen.getByRole('button', { name: 'Sending...' })).toBeDisabled()

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(
        contactFormEndpoint,
        expect.objectContaining({
          headers: {
            Accept: 'application/json',
          },
          method: 'POST',
        }),
      )
    })

    expect(
      await screen.findByText('Thank you. Your message has been sent.'),
    ).toHaveAttribute('role', 'status')
    expect(screen.getByRole('button', { name: 'Send inquiry' })).toBeEnabled()
  })

  it('shows an error message when the form service rejects the request', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValue(
      new Response(null, { status: 500 }),
    )
    renderWithProviders(<ContactPage />, { initialEntries: ['/contact'] })

    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }))

    expect(
      await screen.findByText(
        'Something went wrong. Please try again or email me directly.',
      ),
    ).toHaveAttribute('role', 'status')
  })
})
