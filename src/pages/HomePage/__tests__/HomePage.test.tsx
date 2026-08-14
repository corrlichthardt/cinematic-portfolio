import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { HomePage } from '..'

describe('HomePage', () => {
  it('renders the home hero content', () => {
    renderWithProviders(<HomePage />)

    expect(
      screen.getByRole('main', { name: 'Homepage hero' }),
    ).toBeInTheDocument()
  })
})
