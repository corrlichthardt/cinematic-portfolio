import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CustomCursor } from '..'

type MatchMediaMock = ReturnType<typeof vi.fn>

function mockMatchMedia({
  finePointer = true,
  reducedMotion = false,
}: {
  finePointer?: boolean
  reducedMotion?: boolean
}) {
  const matchMediaMock: MatchMediaMock = vi.fn((query: string) => ({
    matches: query.includes('pointer: fine') ? finePointer : reducedMotion,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: matchMediaMock,
  })

  return matchMediaMock
}

describe('CustomCursor', () => {
  afterEach(() => {
    document.documentElement.classList.remove('has-custom-cursor')
    vi.restoreAllMocks()
  })

  it('renders the custom cursor for fine pointer users', () => {
    mockMatchMedia({})

    const { container } = render(<CustomCursor />)

    expect(container.querySelector('.custom-cursor')).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('has-custom-cursor')
  })

  it('does not render for reduced motion users', () => {
    mockMatchMedia({ reducedMotion: true })

    const { container } = render(<CustomCursor />)

    expect(container.querySelector('.custom-cursor')).not.toBeInTheDocument()
    expect(document.documentElement).not.toHaveClass('has-custom-cursor')
  })

  it('tracks interactive hover state', () => {
    mockMatchMedia({})
    const { container } = render(
      <>
        <CustomCursor />
        <button type="button">Open</button>
      </>,
    )

    fireEvent.pointerMove(screen.getByRole('button', { name: 'Open' }), {
      clientX: 24,
      clientY: 32,
    })

    expect(container.querySelector('.custom-cursor')).toHaveClass(
      'custom-cursor--interactive',
      'custom-cursor--visible',
    )
    expect(container.querySelector('.custom-cursor')).toHaveStyle({
      transform: 'translate3d(24px, 32px, 0)',
    })
  })

  it('hides the decorative cursor over text fields', () => {
    mockMatchMedia({})
    const { container } = render(
      <>
        <CustomCursor />
        <textarea aria-label="Message" />
      </>,
    )

    fireEvent.pointerMove(screen.getByLabelText('Message'), {
      clientX: 24,
      clientY: 32,
    })

    expect(container.querySelector('.custom-cursor')).toHaveClass(
      'custom-cursor--native',
    )
  })

  it('hides the decorative cursor over native cursor regions', () => {
    mockMatchMedia({})
    const { container } = render(
      <>
        <CustomCursor />
        <button data-native-cursor="zoom-in" type="button">
          Open image
        </button>
      </>,
    )

    fireEvent.pointerMove(screen.getByRole('button', { name: 'Open image' }), {
      clientX: 24,
      clientY: 32,
    })

    expect(container.querySelector('.custom-cursor')).toHaveClass(
      'custom-cursor--native',
    )
  })
})
