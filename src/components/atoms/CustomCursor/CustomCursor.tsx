import { useCustomCursor } from './hooks/useCustomCursor'

export function CustomCursor() {
  const { cursorState, isEnabled } = useCustomCursor()

  if (!isEnabled) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor ${cursorState.isVisible ? 'custom-cursor--visible' : ''} ${cursorState.isHoveringInteractive ? 'custom-cursor--interactive' : ''} ${cursorState.isUsingNativeCursor ? 'custom-cursor--native' : ''}`}
      style={{
        transform: `translate3d(${cursorState.x}px, ${cursorState.y}px, 0)`,
      }}
    >
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
    </div>
  )
}
