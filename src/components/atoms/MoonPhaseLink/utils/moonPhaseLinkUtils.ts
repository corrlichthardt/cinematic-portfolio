import { joinClasses } from '../../../../common/utils'
import type {
  MoonPhaseLinkClassNameOptions,
  MoonPhaseLinkClassNames,
  MoonPhaseLinkLayout,
  MoonPhaseLinkProps,
  MoonPhaseLinkTone,
} from '../types'

const stackedLabelClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: 'text-white/72 group-hover:text-white',
  light: 'text-black/72 group-hover:text-black',
  lightOnDesktop:
    'text-white/72 group-hover:text-white [@media_(min-width:768px)_and_(min-height:851px)]:text-black/72 [@media_(min-width:768px)_and_(min-height:851px)]:group-hover:text-black',
}

const stackedActiveLabelClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: 'font-semibold text-white',
  light: 'font-semibold text-black',
  lightOnDesktop:
    'font-semibold text-white [@media_(min-width:768px)_and_(min-height:851px)]:text-black',
}

const lightStackedOrbClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: '',
  light: 'border-black/22 bg-white',
  lightOnDesktop:
    '[@media_(min-width:768px)_and_(min-height:851px)]:border-black/22 [@media_(min-width:768px)_and_(min-height:851px)]:bg-white',
}

const sharedClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline [@media_(min-width:768px)_and_(min-height:851px)]:absolute [@media_(min-width:768px)_and_(min-height:851px)]:block [@media_(min-width:768px)_and_(min-height:851px)]:min-w-0 [@media_(min-width:768px)_and_(min-height:851px)]:-translate-x-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:-translate-y-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:left-[var(--moon-x)] [@media_(min-width:768px)_and_(min-height:851px)]:top-[var(--moon-y)]',
  stacked:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline',
}

const labelLayoutClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    '[@media_(min-width:768px)_and_(min-height:851px)]:absolute [@media_(min-width:768px)_and_(min-height:851px)]:left-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:top-full [@media_(min-width:768px)_and_(min-height:851px)]:mt-3 [@media_(min-width:768px)_and_(min-height:851px)]:min-w-0 [@media_(min-width:768px)_and_(min-height:851px)]:max-w-none [@media_(min-width:768px)_and_(min-height:851px)]:-translate-x-1/2 [@media_(min-width:768px)_and_(min-height:851px)]:rounded-full [@media_(min-width:768px)_and_(min-height:851px)]:border [@media_(min-width:768px)_and_(min-height:851px)]:border-white/15 [@media_(min-width:768px)_and_(min-height:851px)]:bg-black/55 [@media_(min-width:768px)_and_(min-height:851px)]:px-3 [@media_(min-width:768px)_and_(min-height:851px)]:py-1 [@media_(min-width:768px)_and_(min-height:851px)]:text-center [@media_(min-width:768px)_and_(min-height:851px)]:text-[0.58rem] [@media_(min-width:768px)_and_(min-height:851px)]:tracking-[0.38em] [@media_(min-width:768px)_and_(min-height:851px)]:opacity-0',
  stacked: '',
}

const stackedOrbShadowClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive: '',
  stacked: 'shadow-none',
}

const responsiveLabelClasses =
  'text-white/72 group-hover:text-white [@media_(min-width:768px)_and_(min-height:851px)]:text-white/0 [@media_(min-width:768px)_and_(min-height:851px)]:group-hover:text-white/85 [@media_(min-width:768px)_and_(min-height:851px)]:group-hover:opacity-100'
const responsiveActiveLabelClasses =
  'font-semibold text-white [@media_(min-width:768px)_and_(min-height:851px)]:text-white/90 [@media_(min-width:768px)_and_(min-height:851px)]:opacity-100'

function getActiveStackedLabelClasses(
  isActive: boolean,
  tone: MoonPhaseLinkTone,
): string | false {
  return isActive && stackedActiveLabelClassesByTone[tone]
}

function getActiveResponsiveLabelClasses(isActive: boolean): string | false {
  return isActive && responsiveActiveLabelClasses
}

function getActiveOrbClasses(isActive: boolean): string | false {
  return isActive && 'border-gold'
}

export function getMoonPhaseLinkClassNames({
  isActive,
  layout,
  tone,
}: MoonPhaseLinkClassNameOptions): MoonPhaseLinkClassNames {
  const labelClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
    responsive: joinClasses(
      responsiveLabelClasses,
      getActiveResponsiveLabelClasses(isActive),
    ),
    stacked: joinClasses(
      stackedLabelClassesByTone[tone],
      getActiveStackedLabelClasses(isActive, tone),
    ),
  }
  const orbClasses = joinClasses(
    'border-[rgba(244,239,231,0.45)] bg-[rgba(10,8,8,0.72)] group-hover:scale-110 group-hover:border-gold',
    stackedOrbShadowClassesByLayout[layout],
    lightStackedOrbClassesByTone[tone],
    getActiveOrbClasses(isActive),
  )

  return {
    labelClasses: labelClassesByLayout[layout],
    orbClasses,
    sharedClasses: sharedClassesByLayout[layout],
  }
}

export function getLabelLayoutClasses(layout: MoonPhaseLinkLayout): string {
  return labelLayoutClassesByLayout[layout]
}

export function isActionMoonPhaseLink(
  props: MoonPhaseLinkProps,
): props is Extract<MoonPhaseLinkProps, { onClick: () => void }> {
  return typeof props.onClick === 'function'
}
