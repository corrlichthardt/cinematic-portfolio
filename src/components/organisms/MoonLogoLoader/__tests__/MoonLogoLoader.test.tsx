import { act, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { MoonLogoLoader } from '..'

describe('MoonLogoLoader', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the route loader with orbit rings and stars', () => {
    renderWithProviders(<MoonLogoLoader />)

    expect(
      screen.getByRole('status', { name: 'Loading artofcorr' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Art of Corr')).toBeInTheDocument()
    expect(document.querySelectorAll('.moon-logo-loader img')).toHaveLength(0)
    expect(document.querySelectorAll('.moon-loader-phase')).toHaveLength(8)
    expect(document.querySelector('.moon-loader-axis')).toBeInTheDocument()
    expect(
      document.querySelector('.moon-loader-outer-ring'),
    ).toBeInTheDocument()
    expect(document.querySelectorAll('.moon-loader-star')).toHaveLength(28)
  })

  it('removes the loader after the animation finishes', () => {
    vi.useFakeTimers()
    renderWithProviders(<MoonLogoLoader durationMs={100} />)

    expect(
      screen.getByRole('status', { name: 'Loading artofcorr' }),
    ).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(750)
    })

    expect(
      screen.queryByRole('status', { name: 'Loading artofcorr' }),
    ).not.toBeInTheDocument()
  })
})
