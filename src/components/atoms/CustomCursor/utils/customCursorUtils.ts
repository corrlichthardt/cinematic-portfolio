const interactiveSelector =
  'a, button, input, textarea, select, summary, [role="button"], [tabindex]:not([tabindex="-1"])'
const nativeCursorSelector =
  'input, textarea, select, [contenteditable="true"], [data-native-cursor]'

export function canUseCustomCursor(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function isInteractiveElement(target: EventTarget | null): boolean {
  return (
    target instanceof Element && target.closest(interactiveSelector) !== null
  )
}

export function isNativeCursorElement(target: EventTarget | null): boolean {
  return (
    target instanceof Element && target.closest(nativeCursorSelector) !== null
  )
}
