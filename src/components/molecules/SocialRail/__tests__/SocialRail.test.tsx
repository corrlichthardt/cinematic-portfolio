import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { SocialRail } from '..'

describe('SocialRail', () => {
  it('renders the set of social media links', () => {
    renderWithProviders(<SocialRail />)

    expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'YouTube' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'TikTok' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
  })

  it('can render inline on mobile without the follow text or line visible', () => {
    renderWithProviders(<SocialRail mobilePlacement="inline" />)

    expect(screen.getByLabelText('Social media links')).toHaveClass(
      'relative',
      'flex-row',
      'sm:absolute',
    )
    expect(screen.getByText('Follow me')).toHaveClass('hidden')
  })

  it('can render at the mobile bottom before becoming the desktop rail', () => {
    renderWithProviders(<SocialRail mobilePlacement="bottom" />)

    expect(screen.getByLabelText('Social media links')).toHaveClass(
      'bottom-6',
      'flex-row',
      'sm:top-1/2',
      'sm:flex-col',
    )
  })
})
