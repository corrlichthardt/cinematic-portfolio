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
    'text-white/72 group-hover:text-white md:text-black/72 md:group-hover:text-black',
}

const stackedActiveLabelClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: 'font-semibold text-white',
  light: 'font-semibold text-black',
  lightOnDesktop: 'font-semibold text-white md:text-black',
}

const lightStackedOrbClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: '',
  light: 'border-black/22 bg-white',
  lightOnDesktop: 'md:border-black/22 md:bg-white',
}

const sharedClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline md:absolute md:block md:min-w-0 md:-translate-x-1/2 md:-translate-y-1/2 md:left-[var(--moon-x)] md:top-[var(--moon-y)]',
  stacked:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline',
}

const labelLayoutClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    'md:absolute md:left-1/2 md:top-full md:mt-3 md:min-w-0 md:max-w-none md:-translate-x-1/2 md:rounded-full md:border md:border-white/15 md:bg-black/55 md:px-3 md:py-1 md:text-center md:text-[0.58rem] md:tracking-[0.38em] md:opacity-0',
  stacked: '',
}

const stackedOrbShadowClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive: '',
  stacked: 'shadow-none',
}

const responsiveLabelClasses =
  'text-white/72 group-hover:text-white md:text-white/0 md:group-hover:text-white/85 md:group-hover:opacity-100'
const responsiveActiveLabelClasses =
  'font-semibold text-white md:text-white/90 md:opacity-100'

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
