import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { AboutPage } from '..'

describe('AboutPage', () => {
  it('renders the about page', () => {
    renderWithProviders(<AboutPage />, { initialEntries: ['/about'] })

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'About' })).toHaveClass('text-gold')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact',
    )
    expect(
      screen.queryByRole('link', { name: 'Photography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Portrait of Corrina' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Portrait of Corrina' }),
    ).toHaveAttribute('src', expect.stringContaining('about-portrait.jpg'))
    expect(screen.getByText('Behind the work')).toBeInTheDocument()
    expect(
      screen.getByText('Behind the work').parentElement?.parentElement,
    ).toHaveClass('-mt-28', 'sm:-mt-36', 'lg:mt-0')
    expect(screen.getByText('Behind the work').parentElement).toHaveClass(
      'lg:absolute',
      'lg:left-[-4rem]',
    )
    expect(
      screen.getByText(
        'By day, I work full-time in frontend web development, building UX-friendly ecommerce interfaces with React, TypeScript, Next.js, Magento 2, Shopware, and headless architectures.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'I am originally from New Zealand and moved to Germany around ten years ago. I have a twin sister, I am married, and I am now settled here with our dog, Cheddar. Away from photography and code, I enjoy wushu, longboarding, and reading gothic fiction.',
      ),
    ).toBeInTheDocument()
  })
})
