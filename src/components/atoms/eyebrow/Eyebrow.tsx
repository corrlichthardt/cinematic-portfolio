import type { EyebrowProps } from './types.ts'

const alignmentClasses: Record<NonNullable<EyebrowProps['align']>, string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
}

export function Eyebrow({ label, detail, align = 'left' }: EyebrowProps) {
  return (
    <div
      className={`flex flex-col gap-1 ${alignmentClasses[align]}`}
      data-testid="eyebrow"
    >
      <span className="text-[0.55rem] uppercase tracking-[0.45em] text-white/80">
        {label}
      </span>
      <span className="text-[0.55rem] uppercase tracking-[0.35em] text-white/60">
        {detail}
      </span>
    </div>
  )
}
