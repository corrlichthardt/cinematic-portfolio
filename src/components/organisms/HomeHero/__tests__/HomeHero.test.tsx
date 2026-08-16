import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { HomeHero } from '..'

describe('HomeHero', () => {
  it('renders the homepage hero landmark and title', () => {
    renderWithProviders(<HomeHero />)

    expect(
      screen.getByRole('main', { name: 'Homepage hero' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Corrina Lichthardt' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Photography' })).toHaveAttribute(
      'href',
      '/photography',
    )
    expect(screen.getByRole('link', { name: 'Videography' })).toHaveAttribute(
      'href',
      '/videography',
    )
    expect(screen.getByRole('link', { name: 'Websites' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Shop' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Switch language to German' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Choose your path' }).closest('div'),
    ).toHaveClass('z-[60]')
    expect(screen.getAllByRole('link', { name: 'Contact' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'About' })).toHaveLength(2)
  })
})
