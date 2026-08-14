import { render } from '@testing-library/react'
import { createElement, type ReactElement } from 'react'
import { TestProviders } from './TestProviders'

type RenderWithProvidersOptions = {
  initialEntries?: string[]
}

export function renderWithProviders(
  ui: ReactElement,
  options?: RenderWithProvidersOptions,
) {
  return render(ui, {
    wrapper: ({ children }) =>
      createElement(
        TestProviders,
        { initialEntries: options?.initialEntries },
        children,
      ),
  })
}
