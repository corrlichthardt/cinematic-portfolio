import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { MoonPhaseNavigation } from '..'

describe('MoonPhaseNavigation', () => {
  it('renders moon links for the homepage destinations', () => {
    renderWithProviders(<MoonPhaseNavigation />)

    expect(
      screen.getByRole('button', { name: 'Choose your path' }),
    ).toHaveAttribute('aria-expanded', 'false')
    const moonLinks = screen.getAllByRole('link')
    expect(moonLinks.map((link) => link.getAttribute('aria-label'))).toEqual([
      'Photography',
      'Videography',
      'Websites',
      'Services',
      'About',
      'Contact',
      'Shop',
    ])

    expect(screen.getByRole('link', { name: 'Photography' })).toHaveAttribute(
      'href',
      '/photography',
    )
    expect(screen.getByRole('link', { name: 'Videography' })).toHaveAttribute(
      'href',
      '/videography',
    )
    expect(screen.getByRole('link', { name: 'Websites' })).toHaveAttribute(
      'href',
      '/websites',
    )
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute(
      'href',
      '/services',
    )
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact',
    )
    expect(screen.getByRole('link', { name: 'Shop' })).toHaveAttribute(
      'href',
      '/shop',
    )
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Switch language to German' }),
    ).toBeInTheDocument()
  })

  it('marks the current route as active', () => {
    renderWithProviders(<MoonPhaseNavigation />, {
      initialEntries: ['/photography'],
    })

    expect(screen.getByRole('link', { name: 'Photography' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByText('Photography')).toHaveClass('font-semibold')
    expect(
      screen.getByRole('link', { name: 'Videography' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('expands the mobile moon path from the choose path button', () => {
    renderWithProviders(<MoonPhaseNavigation />)

    const toggleButton = screen.getByRole('button', {
      name: 'Choose your path',
    })
    const mobilePath = document.querySelector('#mobile-moon-path')

    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(mobilePath).toHaveClass('fixed', 'invisible')

    fireEvent.click(toggleButton)

    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    expect(mobilePath).toHaveClass('visible', 'bg-black/94')
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument()
  })

  it('can show a mobile home link for header-triggered navigation', () => {
    renderWithProviders(<MoonPhaseNavigation showMobileHomeLink />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Choose your path',
      }),
    )

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('w-full')
  })

  it('can render the fullscreen menu with inverse colours', () => {
    renderWithProviders(
      <MoonPhaseNavigation
        fullScreenMenu
        menuTone="light"
        mobileMenuOpen
        showMobileHomeLink
      />,
    )

    expect(document.querySelector('#mobile-moon-path')).toHaveClass('bg-white')
    expect(document.querySelector('#mobile-moon-path')).not.toHaveClass(
      'bg-black/94',
    )
    expect(screen.getByText('Photography')).toHaveClass('text-black/72')
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(
      'text-black/78',
    )
  })

  it('toggles the final moon phase into the German locale', () => {
    renderWithProviders(<MoonPhaseNavigation />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Switch language to German' }),
    )

    expect(screen.getByRole('link', { name: 'Fotografie' })).toHaveAttribute(
      'href',
      '/photography',
    )
    expect(
      screen.getByRole('button', { name: 'Sprache auf Englisch umstellen' }),
    ).toBeInTheDocument()
  })
})
