import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { WebsitesPage } from '..'

describe('WebsitesPage', () => {
  it('renders the websites page', () => {
    renderWithProviders(<WebsitesPage />, { initialEntries: ['/websites'] })

    expect(screen.getByRole('heading', { name: 'Websites' })).toHaveClass(
      'text-black',
    )
    expect(screen.getByRole('link', { name: 'About' })).toHaveClass(
      'text-black/65',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass(
      'text-black/65',
    )
    expect(
      screen.queryByRole('link', { name: 'Videography' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getAllByAltText('Corrina Lichthardt logo')[0],
    ).toHaveAttribute('src', expect.stringContaining('logo.svg'))
    expect(
      screen.getAllByAltText('Corrina Lichthardt logo')[0],
    ).not.toHaveAttribute('src', expect.stringContaining('logo-inverse.svg'))
    expect(screen.getByText('Selected websites')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Digital spaces for visual brands, service businesses, and story-led projects shaped with thoughtful frontend craft.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Website showcases' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Therapie Wood' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Therapie Wood website preview' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'A warm, content-rich site for physiotherapy, osteopathy, chiropractic care, and acupuncture, designed for animals and their owners.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('NMLA')).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'NMLA website preview' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'A clean digital presence for Nicolas Müller Landschaftsarchitekt, presenting expertise, projects, and studio profile.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Built-in appointment calendar and booking app'),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Open website' })).toHaveLength(
      2,
    )
    expect(
      screen.getAllByRole('link', { name: 'Open website' })[0],
    ).toHaveAttribute('href', 'https://www.therapiewood.de/')
    expect(
      screen.getAllByRole('link', { name: 'Open website' })[1],
    ).toHaveAttribute('href', 'https://nmla.de/')
  })
})
