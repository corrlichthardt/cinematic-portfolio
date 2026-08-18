import { Link } from 'react-router-dom'
import { joinClasses } from '../../../common/utils'
import {
  getLabelLayoutClasses,
  getMoonPhaseLinkClassNames,
  isActionMoonPhaseLink,
} from './utils/moonPhaseLinkUtils'
import type {
  ActionMoonPhaseLinkProps,
  MoonPhaseLinkContentProps,
  MoonPhaseLinkProps,
  MoonPhaseLinkWrapperProps,
  RoutedMoonPhaseLinkProps,
} from './types'

function MoonPhaseLinkContent({
  classNames,
  label,
  layout,
  phaseFill,
}: MoonPhaseLinkContentProps) {
  return (
    <>
      <span
        className={joinClasses(
          'relative flex h-10 w-10 items-center justify-center rounded-full border shadow-[0_0_24px_rgba(0,0,0,0.35)] transition duration-300 [@media_(min-width:768px)_and_(min-height:851px)]:h-9 [@media_(min-width:768px)_and_(min-height:851px)]:w-9',
          classNames.orbClasses,
        )}
      >
        <span
          aria-hidden="true"
          className="h-5 w-5 rounded-full"
          style={{
            background: phaseFill,
            boxShadow: '0 0 0 1px rgba(244, 239, 231, 0.32)',
          }}
        />
      </span>
      <span
        className={joinClasses(
          'pointer-events-none min-w-34 text-left text-[0.62rem] uppercase leading-relaxed tracking-[0.24em] transition duration-300',
          getLabelLayoutClasses(layout),
          classNames.labelClasses,
        )}
      >
        {label}
      </span>
    </>
  )
}

function RoutedMoonPhaseLink({
  ariaLabel,
  classNames,
  isActive,
  label,
  layout,
  phaseFill,
  positionStyle,
  to,
}: RoutedMoonPhaseLinkProps & MoonPhaseLinkWrapperProps) {
  return (
    <Link
      aria-current={isActive ? 'page' : undefined}
      aria-label={ariaLabel ?? label}
      className={classNames.sharedClasses}
      style={positionStyle}
      to={to}
    >
      <MoonPhaseLinkContent
        classNames={classNames}
        label={label}
        layout={layout}
        phaseFill={phaseFill}
      />
    </Link>
  )
}

function ActionMoonPhaseLink({
  ariaLabel,
  classNames,
  label,
  layout,
  onClick,
  phaseFill,
  positionStyle,
}: ActionMoonPhaseLinkProps & MoonPhaseLinkContentProps) {
  return (
    <button
      aria-label={ariaLabel}
      className={classNames.sharedClasses}
      onClick={onClick}
      style={positionStyle}
      type="button"
    >
      <MoonPhaseLinkContent
        classNames={classNames}
        label={label}
        layout={layout}
        phaseFill={phaseFill}
      />
    </button>
  )
}

export function MoonPhaseLink(props: MoonPhaseLinkProps) {
  const { isActive = false, layout = 'responsive', tone = 'dark' } = props
  const classNames = getMoonPhaseLinkClassNames({ isActive, layout, tone })
  const visualProps = {
    classNames,
    label: props.label,
    layout,
    phaseFill: props.phaseFill,
  }

  if (isActionMoonPhaseLink(props)) {
    return (
      <ActionMoonPhaseLink
        {...props}
        {...visualProps}
        positionStyle={props.positionStyle}
      />
    )
  }

  return (
    <RoutedMoonPhaseLink
      {...props}
      {...visualProps}
      isActive={isActive}
      positionStyle={props.positionStyle}
    />
  )
}
