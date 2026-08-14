import { joinClasses } from '../../../common/utils'
import type {
  MoonPhaseLinkClassNameOptions,
  MoonPhaseLinkClassNames,
  MoonPhaseLinkLayout,
  MoonPhaseLinkProps,
  MoonPhaseLinkTone,
} from './types'

const stackedLabelClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: 'text-white/72 group-hover:text-white',
  light: 'text-black/72 group-hover:text-black',
  lightOnDesktop:
    'text-white/72 group-hover:text-white sm:text-black/72 sm:group-hover:text-black',
}

const stackedActiveLabelClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: 'font-semibold text-white',
  light: 'font-semibold text-black',
  lightOnDesktop: 'font-semibold text-white sm:text-black',
}

const lightStackedOrbClassesByTone: Record<MoonPhaseLinkTone, string> = {
  dark: '',
  light: 'border-black/22 bg-white',
  lightOnDesktop: 'sm:border-black/22 sm:bg-white',
}

const sharedClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline sm:absolute sm:block sm:min-w-0 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:left-[var(--moon-x)] sm:top-[var(--moon-y)]',
  stacked:
    'group relative z-10 flex min-w-0 items-center gap-3 border-0 bg-transparent p-0 no-underline',
}

const labelLayoutClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive:
    'sm:absolute sm:left-1/2 sm:top-full sm:mt-3 sm:min-w-0 sm:max-w-none sm:-translate-x-1/2 sm:rounded-full sm:border sm:border-white/15 sm:bg-black/55 sm:px-3 sm:py-1 sm:text-center sm:text-[0.58rem] sm:tracking-[0.38em] sm:opacity-0',
  stacked: '',
}

const stackedOrbShadowClassesByLayout: Record<MoonPhaseLinkLayout, string> = {
  responsive: '',
  stacked: 'shadow-none',
}

const responsiveLabelClasses =
  'text-white/72 group-hover:text-white sm:text-white/0 sm:group-hover:text-white/85 sm:group-hover:opacity-100'
const responsiveActiveLabelClasses =
  'font-semibold text-white sm:text-white/90 sm:opacity-100'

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
