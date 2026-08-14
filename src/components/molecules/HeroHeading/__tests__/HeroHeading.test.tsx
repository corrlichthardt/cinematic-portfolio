import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { HeroHeading } from '..'

describe('HeroHeading', () => {
  it('renders the homepage title and supporting copy', () => {
    renderWithProviders(<HeroHeading title="Corrina Lichthardt" />)

    expect(
      screen.getByRole('heading', { name: 'Corrina Lichthardt' }),
    ).toBeInTheDocument()
    const visualLabels = screen.getAllByText('Visual portfolio')
    expect(visualLabels).toHaveLength(2)
    expect(screen.getByText('Photography and film')).toBeInTheDocument()
    expect(screen.getByText('Step into my world')).toBeInTheDocument()
    expect(
      screen.getByText('Cinematic fragments and haunted visuals'),
    ).toBeInTheDocument()
    expect(visualLabels[0]).toHaveClass('tracking-[0.45em]')
  })
})
