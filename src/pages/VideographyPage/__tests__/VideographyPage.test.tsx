import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { VideographyPage } from '..'

describe('VideographyPage', () => {
  it('renders the videography page and opens the selected video in an overlay', () => {
    const { container } = renderWithProviders(<VideographyPage />, {
      initialEntries: ['/videography'],
    })
    const backgroundVideo = container.querySelector('video')

    expect(
      screen.getByRole('heading', { name: 'Videography' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('complementary', { name: 'Page links' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Scroll to top' }),
    ).not.toBeInTheDocument()
    expect(backgroundVideo).toHaveAttribute('autoplay')
    expect(backgroundVideo).toHaveAttribute('loop')
    expect(backgroundVideo).toHaveProperty('muted', true)
    expect(
      screen.getByRole('button', {
        name: /DREAMING OF GHOSTS/i,
      }),
    ).toBeInTheDocument()
    const dreamingThumbnail = screen.getByRole('img', {
      name: 'DREAMING OF GHOSTS',
    })
    expect(dreamingThumbnail).toHaveAttribute(
      'src',
      'https://i.ytimg.com/vi/wkN0OkDoik8/maxresdefault.jpg',
    )
    fireEvent.error(dreamingThumbnail)
    expect(dreamingThumbnail).toHaveAttribute(
      'src',
      'https://i.ytimg.com/vi/wkN0OkDoik8/hqdefault.jpg',
    )
    expect(
      screen.getAllByRole('heading', { name: 'DREAMING OF GHOSTS' })[0],
    ).toHaveClass('text-[0.75rem]', 'tracking-[0.45em]')
    expect(screen.getAllByText('2026')[0]).toHaveClass('text-[0.75rem]')
    expect(screen.queryByTitle('DER SERVER')).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: /SIREN SONG/i,
      }),
    )

    expect(screen.getByTitle('SIREN SONG')).toHaveAttribute(
      'src',
      expect.stringContaining('YRA1QimfJJM?autoplay=1'),
    )
    expect(
      screen.getByRole('dialog', { name: 'Video player' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('Now screening')).not.toBeInTheDocument()
    expect(screen.getByText('Now playing')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('dialog', { name: 'Video player' }))

    expect(screen.queryByTitle('SIREN SONG')).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: /SIREN SONG/i,
      }),
    )

    fireEvent.click(screen.getByRole('button', { name: 'Close player' }))

    expect(screen.queryByTitle('SIREN SONG')).not.toBeInTheDocument()
  })

  it('opens Dreaming of Ghosts as the latest timeline video', () => {
    renderWithProviders(<VideographyPage />)

    fireEvent.click(
      screen.getByRole('button', {
        name: /DREAMING OF GHOSTS/i,
      }),
    )

    expect(screen.getByTitle('DREAMING OF GHOSTS')).toHaveAttribute(
      'src',
      expect.stringContaining('wkN0OkDoik8?autoplay=1'),
    )
  })
})
