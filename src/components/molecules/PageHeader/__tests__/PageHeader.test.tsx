import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { PageHeader } from '..'

describe('PageHeader', () => {
  it('renders the localized heading content and back home link', () => {
    renderWithProviders(
      <PageHeader
        eyebrowMessageId="page.about.eyebrow"
        titleMessageId="page.about.title"
      />,
    )

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'About - Back home' }),
    ).toHaveAttribute('href', '/')
    expect(screen.getByRole('banner')).toHaveClass(
      'z-[70]',
      'border-b',
      'border-black',
    )
    expect(
      screen.queryByRole('link', { name: 'Go to homepage' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back home' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: 'Back home' })).toHaveClass(
      'hidden',
      'md:block',
    )
    expect(screen.getByAltText('Corrina Lichthardt logo')).toBeInTheDocument()
  })

  it('opens the fullscreen moon navigation from the logo button', () => {
    renderWithProviders(
      <PageHeader
        eyebrowMessageId="page.about.eyebrow"
        titleMessageId="page.about.title"
      />,
    )

    const mobileMenuButton = screen.getByRole('button', {
      name: 'Choose your path',
    })

    expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(mobileMenuButton)

    expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Photography' })).toHaveAttribute(
      'href',
      '/photography',
    )
    expect(
      document.querySelector('nav[aria-label="Choose your path"]'),
    ).toHaveClass('md:top-full')
    expect(screen.queryByText('Choose your path')).not.toBeInTheDocument()
    expect(document.querySelector('#header-mobile-moon-path')).toHaveClass(
      'top-20',
      'overflow-y-auto',
      'md:top-0',
    )
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('w-full')
  })

  it('keeps the light dropdown just below the header border', () => {
    renderWithProviders(
      <PageHeader
        className="bg-white"
        eyebrowMessageId="page.portfolio.eyebrow"
        isInverted
        logoVariant="default"
        navigationMenuTone="light"
        titleMessageId="page.portfolio.title"
      />,
    )

    expect(
      document.querySelector('nav[aria-label="Choose your path"]'),
    ).toHaveClass('md:top-[calc(100%+1px)]')
  })
})
