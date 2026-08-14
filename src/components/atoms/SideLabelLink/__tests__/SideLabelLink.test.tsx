import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SideLabelLink } from '..'

describe('SideLabelLink', () => {
  it('renders a vertical side label link', () => {
    render(
      <MemoryRouter>
        <SideLabelLink to="/about" label="About" />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
  })
})
