import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { MoonPhaseLink } from '..'

describe('MoonPhaseLink', () => {
  it('renders an accessible moon phase link', () => {
    render(
      <MemoryRouter>
        <MoonPhaseLink
          to="/portfolio"
          label="Videos"
          phaseFill="linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)"
          positionStyle={{ '--moon-x': '50%', '--moon-y': '0%' }}
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Videos' })).toHaveAttribute(
      'href',
      '/portfolio',
    )
  })

  it('renders a moon phase button when an action is provided', () => {
    const onClick = vi.fn()

    render(
      <MemoryRouter>
        <MoonPhaseLink
          ariaLabel="Switch language to German"
          label="Deutsch"
          onClick={onClick}
          phaseFill="linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)"
          positionStyle={{ '--moon-x': '50%', '--moon-y': '0%' }}
        />
      </MemoryRouter>,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Switch language to German' }),
    )

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('removes the moon orb shadow in stacked dropdown layout', () => {
    render(
      <MemoryRouter>
        <MoonPhaseLink
          layout="stacked"
          to="/portfolio"
          label="Videos"
          phaseFill="linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)"
          positionStyle={{ '--moon-x': '50%', '--moon-y': '0%' }}
        />
      </MemoryRouter>,
    )

    const moonOrb = screen
      .getByRole('link', { name: 'Videos' })
      .querySelector('span')

    expect(moonOrb).toHaveClass('shadow-none')
  })
})
