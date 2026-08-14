import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { ShopPage } from '..'

describe('ShopPage', () => {
  it('renders the shop page', () => {
    renderWithProviders(<ShopPage />, { initialEntries: ['/shop'] })

    expect(screen.getByRole('heading', { name: 'Shop' })).toHaveClass(
      'text-black',
    )
    expect(
      screen.getAllByAltText('Corrina Lichthardt logo')[0],
    ).toHaveAttribute('src', expect.stringContaining('logo.svg'))
    expect(screen.getByText('Coming Soon...')).toHaveClass('text-black/80')
    expect(screen.getByRole('link', { name: 'About' })).toHaveClass(
      'text-black/65',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass(
      'text-black/65',
    )
    expect(
      screen.queryByRole('link', { name: 'Photography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
  })
})
