import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { renderWithProviders } from './test/renderWithProviders'

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers()
    document.body.style.overflow = ''
  })

  it('renders the homepage hero', () => {
    renderWithProviders(<App />, { initialEntries: ['/'] })

    expect(
      screen.getByRole('main', { name: 'Homepage hero' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Photography' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Videography' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Shop' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Switch language to German' }),
    ).toBeInTheDocument()
  })

  it('shows the loader on first site entry', () => {
    renderWithProviders(<App />, { initialEntries: ['/about'] })

    expect(
      screen.getByRole('status', { name: 'Loading artofcorr' }),
    ).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('restores page scrolling after the loader finishes', () => {
    vi.useFakeTimers()
    renderWithProviders(<App />, { initialEntries: ['/photography'] })

    expect(document.body.style.overflow).toBe('hidden')

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(
      screen.queryByRole('status', { name: 'Loading artofcorr' }),
    ).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('does not replay the loader for simple page navigation', () => {
    vi.useFakeTimers()
    renderWithProviders(<App />, { initialEntries: ['/'] })

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(
      screen.queryByRole('status', { name: 'Loading artofcorr' }),
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getAllByRole('link', { name: 'About' })[0])

    expect(
      screen.queryByRole('status', { name: 'Loading artofcorr' }),
    ).not.toBeInTheDocument()
  })

  it('replays the loader for heavier media routes', () => {
    vi.useFakeTimers()
    renderWithProviders(<App />, { initialEntries: ['/'] })

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    fireEvent.click(screen.getByRole('link', { name: 'Photography' }))

    expect(
      screen.getByRole('status', { name: 'Loading artofcorr' }),
    ).toBeInTheDocument()
  })
})
