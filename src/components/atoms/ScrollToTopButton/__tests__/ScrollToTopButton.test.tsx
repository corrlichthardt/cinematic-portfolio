import { fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { ScrollToTopButton } from '..'

function setScrollY(scrollY: number) {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    value: scrollY,
  })
}

describe('ScrollToTopButton', () => {
  afterEach(() => {
    setScrollY(0)
    vi.restoreAllMocks()
  })

  it('only appears after the page has been scrolled', () => {
    setScrollY(0)
    renderWithProviders(<ScrollToTopButton threshold={100} />)

    expect(
      screen.queryByRole('button', { name: 'Scroll to top' }),
    ).not.toBeInTheDocument()

    setScrollY(140)
    fireEvent.scroll(window)

    expect(
      screen.getByRole('button', { name: 'Scroll to top' }),
    ).toBeInTheDocument()
  })

  it('smoothly scrolls back to the top', () => {
    setScrollY(140)
    const scrollToSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => undefined)

    renderWithProviders(<ScrollToTopButton threshold={100} />)

    fireEvent.click(screen.getByRole('button', { name: 'Scroll to top' }))

    expect(scrollToSpy).toHaveBeenCalledWith({
      behavior: 'smooth',
      top: 0,
    })
  })
})
