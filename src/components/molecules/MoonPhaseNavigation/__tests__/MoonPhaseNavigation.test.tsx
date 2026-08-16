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
    expect(toggleButton).toHaveClass('z-[60]', 'self-start')
    expect(mobilePath).toHaveClass(
      'fixed',
      'invisible',
      'inset-0',
      'overflow-hidden',
    )

    fireEvent.click(toggleButton)

    expect(toggleButton).toBeVisible()
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.documentElement.style.overflow).toBe('hidden')
    expect(mobilePath).toHaveClass('visible', 'z-50', 'bg-black/94')
    expect(mobilePath?.firstElementChild).toHaveClass(
      'mt-20',
      'overflow-y-auto',
    )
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

  it('can show social links in the homepage mobile menu', () => {
    renderWithProviders(<MoonPhaseNavigation showMobileSocialLinks />)
    const mobilePath = document.querySelector('#mobile-moon-path')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Choose your path',
      }),
    )

    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument()
    expect(mobilePath?.firstElementChild).toHaveClass(
      'max-h-[calc(100svh-9.5rem)]',
      'pb-4',
    )
    expect(mobilePath?.firstElementChild).not.toHaveClass('min-h-full')
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/artofcorr/',
    )
    expect(
      screen.getByRole('link', { name: 'Instagram' }).parentElement,
    ).toHaveClass('absolute', 'bottom-5')
    expect(screen.getByRole('link', { name: 'YouTube' })).toHaveAttribute(
      'href',
      'https://www.youtube.com/@theartofcorr',
    )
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
