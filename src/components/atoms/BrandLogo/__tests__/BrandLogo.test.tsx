import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { BrandLogo } from '..'

describe('BrandLogo', () => {
  it('renders the brand logo image', () => {
    renderWithProviders(<BrandLogo />)

    expect(screen.getByAltText('Corrina Lichthardt logo')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Go to homepage' }),
    ).toHaveAttribute('href', '/')
  })

  it('renders the inverse logo variant', () => {
    renderWithProviders(<BrandLogo variant="inverse" />)

    expect(screen.getByAltText('Corrina Lichthardt logo')).toHaveAttribute(
      'src',
      expect.stringContaining('logo-inverse.svg'),
    )
  })
})
