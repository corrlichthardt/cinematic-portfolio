import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { ServicesPage } from '..'

describe('ServicesPage', () => {
  it('renders the services page', () => {
    renderWithProviders(<ServicesPage />, { initialEntries: ['/services'] })

    expect(
      screen.getByRole('heading', { name: 'Services' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact',
    )
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText(
        'Creative and technical support for cinematic visuals, atmospheric content, and polished digital experiences.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Creative direction' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Concept, visual tone, styling, and art direction for shoots, campaigns, and moving-image worlds.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Photography' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Portrait series, editorials, band and musician imagery, event coverage, and atmospheric still photography.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Web development' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Custom websites and interactive interfaces built with React, TypeScript, Next.js or Vite, and solid frontend architecture.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Webflow builds' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Narrative ideas, filming, editing, pacing, and visual structure for short films, reels, and cinematic pieces.',
      ),
    ).toBeInTheDocument()
    expect(document.querySelectorAll('[aria-hidden="true"]')).not.toHaveLength(
      0,
    )
  })
})
