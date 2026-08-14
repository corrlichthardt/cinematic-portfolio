# Agent Instructions

These instructions apply to all code added or modified in this repository.

## Project Shape

- This project is a Vite + React + TypeScript application.
- Routing lives in `src/router` and page-level screens live in `src/pages`.
- Reusable UI lives in `src/components` and follows the atomic design hierarchy: `atoms`, `molecules`, `organisms`.
- Shared cross-cutting concerns live in focused folders such as `src/contexts`, `src/i18n`, `src/common`, `src/hooks`, `src/styles`, `src/test`, and `src/types`.
- Keep changes aligned with the current folder structure instead of introducing parallel patterns for the same concern.
- Folder naming for components, contexts, and pages should follow PascalCase where the project already does so.

## TypeScript Rules

- Never use `any`.
- Prefer explicit types for public APIs, component props, return values, and shared utilities.
- Use `unknown` instead of `any` when a type is genuinely not known yet, then narrow it safely.
- Prefer discriminated unions, type guards, and generics over loose typing.
- Do not bypass the type system with unsafe assertions unless there is no practical alternative and the reason is documented inline.
- Keep shared types close to the module that owns them unless multiple features genuinely depend on them.

## Component Architecture

- Structure UI components using the atomic design principle.
- Organize components into `atoms`, `molecules`, and `organisms`.
- Keep each component in the smallest sensible level of the hierarchy.
- Promote a component to a higher level only when it composes smaller parts into a meaningful unit.
- Keep presentation concerns separated from business logic where practical.
- Use PascalCase directory and file names for components, matching the current project structure such as `src/components/atoms/BrandLogo/BrandLogo.tsx`.
- Prefer colocating a component's entry point, types, and tests within its own folder.
- Component folders use PascalCase, for example `BrandLogo`, `MoonPhaseNavigation`, and `HomeHero`.
- Each component lives in its own folder with an `index.ts` export.
- Shared component types live in `types.ts` when needed.
- Tests live in a sibling `__tests__` folder.

## Pages, Routing, and App Composition

- Treat files in `src/pages` as route-level composition layers, not as dumping grounds for reusable UI primitives.
- Put reusable UI back into `src/components` once it is shared or clearly general-purpose.
- Update `src/router/AppRouter.tsx` when adding, removing, or renaming routes.
- Keep route paths, page exports, and navigation labels consistent across the app.
- Preserve provider-based app composition patterns already used in the app entry points and tests.

## Internationalization and State

- Respect the existing `react-intl` setup in `src/i18n` and the language state in `src/contexts/LanguageContext`.
- Do not hardcode user-facing copy if it belongs in the locale message catalog.
- When adding translatable content, update the relevant locale files together so supported languages stay in sync.
- Keep context values minimal and intentional; avoid turning context into a general-purpose state store.
- Keep side effects such as `localStorage` updates and document mutations explicit and localized.

## Styling and UI

- Match the existing styling approach in `src/styles` and the current component structure before introducing a new styling pattern.
- Global theme styles live in `src/styles/theme.css`.
- Keep styles consistent with the established visual language unless the task explicitly calls for a design refresh.
- Prefer reusable primitives and composition over one-off markup duplication across pages.
- Build responsive behavior intentionally for both desktop and mobile layouts.
- Tailwind utility classes are used directly in components.
- Large content images should generally live in `public/`.
- Imported UI assets such as logos and component-owned graphics belong in `src/assets/`.

## Testing Expectations

- Every component must include a test.
- Add or update tests alongside the component change in the same unit of work.
- Test observable behavior, not implementation details.
- Cover the main render path, important states, and key user interactions.
- Keep tests deterministic, readable, and small in scope.
- Use the shared test utilities in `src/test`, including provider-aware helpers such as `renderWithProviders`, when a component depends on routing, context, or i18n.
- Add or update page tests when route-level behavior changes.

## Clean Code Practices

- Prefer small, focused components and functions with a single clear responsibility.
- Use clear, intention-revealing names for files, variables, functions, and components.
- Avoid duplication; extract shared logic only when it improves clarity and reuse.
- Keep component props minimal and cohesive.
- Favor composition over deep prop drilling or rigid inheritance-style patterns.
- Remove dead code, commented-out code, and unused imports.
- Handle loading, empty, error, and success states intentionally when relevant.
- Add comments only when they provide context that the code itself cannot communicate.
- Match existing project conventions unless this file defines a stricter rule.

## Change Discipline

- Do not introduce a component without its corresponding test coverage.
- Do not weaken typing, linting, or test expectations to make a change pass.
- Prefer incremental, easy-to-review changes over large mixed-purpose edits.
- When adding new structure, keep folders and filenames consistent with the current atomic design model and PascalCase naming.
- Avoid broad refactors unless they are necessary to complete the requested task safely.

## MCP Usage

- Use the available MCPs when they materially improve accuracy, speed, or confidence instead of guessing.
- Use `context7` for current library and framework documentation, API references, and usage examples when working with tools such as React, React Router, Vite, Vitest, Tailwind, or other dependencies in this project.
- Use `browsermcp` when browser interaction, DOM inspection, screenshots, navigation checks, or runtime verification in the rendered app are necessary.
- Use `sequential-thinking` for multi-step reasoning, ambiguous implementation planning, or debugging paths that benefit from structured analysis.
- Prefer primary sources and project-local code first, then use MCPs to confirm current behavior or fill gaps.
- Do not use MCPs gratuitously; use them where necessary, especially for up-to-date documentation, complex debugging, and browser verification.
