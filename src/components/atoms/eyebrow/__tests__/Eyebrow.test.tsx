import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Eyebrow } from '..'

describe('Eyebrow', () => {
  it('renders its label and detail copy', () => {
    render(<Eyebrow label="Directed by" detail="Corrina Lichthardt" />)

    expect(screen.getByText('Directed by')).toBeInTheDocument()
    expect(screen.getByText('Corrina Lichthardt')).toBeInTheDocument()
  })
})
