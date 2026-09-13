import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { PhotographyPage } from '..'

describe('PhotographyPage', () => {
  it('renders the photography page', () => {
    renderWithProviders(<PhotographyPage />, {
      initialEntries: ['/photography'],
    })

    expect(
      screen.getByRole('heading', { name: 'Photography' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('complementary', { name: 'Page links' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back home' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(
      screen.getByRole('img', {
        name: 'Wide cinematic portrait with warm side light',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Portrait series, editorials, band and musician imagery, events, and atmospheric still photography.',
      ),
    ).toHaveClass('tracking-[0.45em]', 'text-white/80')
    expect(
      screen.getByRole('region', { name: 'Selected photography' }),
    ).toHaveClass('grid-flow-dense')
    expect(
      within(
        screen.getByRole('region', { name: 'Selected photography' }),
      ).getAllByRole('img').length,
    ).toBeGreaterThan(50)
    expect(
      screen.queryByRole('button', { name: 'Scroll to top' }),
    ).not.toBeInTheDocument()
  })

  it('opens a full image view from a gallery tile', () => {
    renderWithProviders(<PhotographyPage />)
    const lastImageAlt = within(
      screen.getByRole('region', { name: 'Selected photography' }),
    )
      .getAllByRole('img')
      .at(-1)
      ?.getAttribute('alt')

    expect(lastImageAlt).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'View full image Photography 1 website',
      }),
    )

    expect(
      screen.getByRole('dialog', { name: 'Photography 1 website' }),
    ).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.body.style.position).toBe('fixed')
    expect(document.documentElement.style.overflow).toBe('hidden')
    expect(screen.getByRole('button', { name: 'Previous' })).toHaveClass(
      'bottom-5',
      'sm:top-1/2',
    )
    expect(screen.getByRole('button', { name: 'Next' })).toHaveClass(
      'bottom-5',
      'sm:top-1/2',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))

    expect(
      screen.getByRole('dialog', { name: lastImageAlt ?? '' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))

    expect(
      screen.getByRole('dialog', { name: 'Photography 1 website' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))

    expect(
      screen.getByRole('dialog', { name: 'Photography 2 website' }),
    ).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'ArrowLeft' })

    expect(
      screen.getByRole('dialog', { name: 'Photography 1 website' }),
    ).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'ArrowRight' })

    expect(
      screen.getByRole('dialog', { name: 'Photography 2 website' }),
    ).toBeInTheDocument()

    fireEvent.click(
      screen.getAllByRole('button', { name: 'Close full image' })[0],
    )

    expect(
      screen.queryByRole('dialog', { name: 'Photography 2 website' }),
    ).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
    expect(document.body.style.position).toBe('')
    expect(document.documentElement.style.overflow).toBe('')
  })
})
