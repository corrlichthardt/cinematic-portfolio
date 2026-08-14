import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { SidePageLinks } from '..'

describe('SidePageLinks', () => {
  it('renders only about and contact links on the homepage', () => {
    renderWithProviders(<SidePageLinks />)

    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()
    expect(
      screen.getByRole('complementary', { name: 'Page links' }),
    ).toHaveClass('z-30')
    expect(
      screen.queryByRole('link', { name: 'Photography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
  })

  it('keeps only about and contact links and marks the current page', () => {
    renderWithProviders(<SidePageLinks />, { initialEntries: ['/about'] })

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
  })

  it('does not render on the photography route', () => {
    renderWithProviders(<SidePageLinks />, { initialEntries: ['/photography'] })

    expect(
      screen.queryByRole('complementary', { name: 'Page links' }),
    ).not.toBeInTheDocument()
  })

  it('does not render on the videography route', () => {
    renderWithProviders(<SidePageLinks />, { initialEntries: ['/videography'] })

    expect(
      screen.queryByRole('complementary', { name: 'Page links' }),
    ).not.toBeInTheDocument()
  })

  it('can render dark text links', () => {
    renderWithProviders(<SidePageLinks tone="dark" />)

    expect(screen.getByRole('link', { name: 'About' })).toHaveClass(
      'text-black/65',
    )
  })
})
