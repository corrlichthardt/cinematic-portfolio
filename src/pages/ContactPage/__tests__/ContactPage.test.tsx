import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { ContactPage } from '..'

describe('ContactPage', () => {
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
      'sm:top-1/2',
    )
    expect(screen.getByRole('form', { name: 'Contact form' })).toHaveClass(
      'order-2',
      'lg:order-1',
    )
    expect(screen.getByRole('form', { name: 'Contact form' })).toHaveAttribute(
      'action',
      'mailto:theartofcorr@gmail.com?subject=New%20inquiry%20from%20artofcorr',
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
    expect(
      screen.getByRole('link', { name: 'theartofcorr@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:theartofcorr@gmail.com')
  })
})
