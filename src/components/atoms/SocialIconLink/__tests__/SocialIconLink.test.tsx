import { render, screen } from '@testing-library/react'
import { FaInstagram } from 'react-icons/fa6'
import { describe, expect, it } from 'vitest'
import { SocialIconLink } from '..'

describe('SocialIconLink', () => {
  it('renders an accessible social link', () => {
    render(
      <SocialIconLink href="#instagram" label="Instagram" icon={FaInstagram} />,
    )

    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      '#instagram',
    )
  })
})
