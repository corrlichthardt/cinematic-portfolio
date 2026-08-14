import { useEffect, useLayoutEffect, useState } from 'react'
import { useIntl } from 'react-intl'
import type { MoonLogoLoaderProps, Star, StarStyle } from './types'

const moonPhases: readonly string[] = [
  'linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)',
  'radial-gradient(circle at 78% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
  '#f4efe7',
  'radial-gradient(circle at 72% 50%, #f4efe7 0 48%, transparent 49%), #0d0a0a',
  'linear-gradient(90deg, #0d0a0a 50%, #f4efe7 50%)',
  'radial-gradient(circle at 22% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
  '#0d0a0a',
  'radial-gradient(circle at 28% 50%, #f4efe7 0 48%, transparent 49%), #0d0a0a',
] as const

const stars: readonly Star[] = [
  {
    startX: '-2vw',
    startY: '-1vh',
    endX: '-48vw',
    endY: '-34vh',
    angle: '-145deg',
    size: '0.12rem',
    delay: '-0.2s',
    duration: '7.4s',
  },
  {
    startX: '1vw',
    startY: '-2vh',
    endX: '42vw',
    endY: '-38vh',
    angle: '-42deg',
    size: '0.1rem',
    delay: '-3.8s',
    duration: '8.2s',
  },
  {
    startX: '-1vw',
    startY: '2vh',
    endX: '-44vw',
    endY: '32vh',
    angle: '143deg',
    size: '0.14rem',
    delay: '-2.2s',
    duration: '7.1s',
  },
  {
    startX: '2vw',
    startY: '1vh',
    endX: '47vw',
    endY: '31vh',
    angle: '37deg',
    size: '0.12rem',
    delay: '-5.4s',
    duration: '8.6s',
  },
  {
    startX: '-3vw',
    startY: '-0.5vh',
    endX: '-55vw',
    endY: '-6vh',
    angle: '-174deg',
    size: '0.09rem',
    delay: '-6.5s',
    duration: '7.8s',
  },
  {
    startX: '3vw',
    startY: '0.5vh',
    endX: '56vw',
    endY: '7vh',
    angle: '7deg',
    size: '0.13rem',
    delay: '-1.4s',
    duration: '8s',
  },
  {
    startX: '0.5vw',
    startY: '-3vh',
    endX: '8vw',
    endY: '-52vh',
    angle: '-81deg',
    size: '0.1rem',
    delay: '-4.9s',
    duration: '7.2s',
  },
  {
    startX: '-0.5vw',
    startY: '3vh',
    endX: '-8vw',
    endY: '51vh',
    angle: '99deg',
    size: '0.11rem',
    delay: '-7.1s',
    duration: '8.4s',
  },
  {
    startX: '-1vw',
    startY: '-2vh',
    endX: '-25vw',
    endY: '-49vh',
    angle: '-117deg',
    size: '0.08rem',
    delay: '-3.4s',
    duration: '8.7s',
  },
  {
    startX: '1vw',
    startY: '-2vh',
    endX: '28vw',
    endY: '-48vh',
    angle: '-60deg',
    size: '0.1rem',
    delay: '-6.8s',
    duration: '7.5s',
  },
  {
    startX: '-1vw',
    startY: '2vh',
    endX: '-29vw',
    endY: '48vh',
    angle: '121deg',
    size: '0.09rem',
    delay: '-2.9s',
    duration: '8.9s',
  },
  {
    startX: '1vw',
    startY: '2vh',
    endX: '31vw',
    endY: '46vh',
    angle: '57deg',
    size: '0.12rem',
    delay: '-5.2s',
    duration: '7.6s',
  },
  {
    startX: '-2vw',
    startY: '-1vh',
    endX: '-52vw',
    endY: '-22vh',
    angle: '-157deg',
    size: '0.11rem',
    delay: '-7.5s',
    duration: '8.3s',
  },
  {
    startX: '2vw',
    startY: '-1vh',
    endX: '50vw',
    endY: '-24vh',
    angle: '-25deg',
    size: '0.09rem',
    delay: '-0.9s',
    duration: '8.8s',
  },
  {
    startX: '-2vw',
    startY: '1vh',
    endX: '-50vw',
    endY: '24vh',
    angle: '154deg',
    size: '0.12rem',
    delay: '-4.6s',
    duration: '7.7s',
  },
  {
    startX: '2vw',
    startY: '1vh',
    endX: '52vw',
    endY: '23vh',
    angle: '24deg',
    size: '0.08rem',
    delay: '-6.1s',
    duration: '8.5s',
  },
  {
    startX: '0vw',
    startY: '-1vh',
    endX: '-16vw',
    endY: '-54vh',
    angle: '-106deg',
    size: '0.13rem',
    delay: '-1.8s',
    duration: '7.3s',
  },
  {
    startX: '0vw',
    startY: '1vh',
    endX: '18vw',
    endY: '53vh',
    angle: '71deg',
    size: '0.1rem',
    delay: '-5.7s',
    duration: '8.1s',
  },
  {
    startX: '-1vw',
    startY: '0vw',
    endX: '-58vw',
    endY: '11vh',
    angle: '169deg',
    size: '0.1rem',
    delay: '-3.2s',
    duration: '9s',
  },
  {
    startX: '1vw',
    startY: '0vw',
    endX: '57vw',
    endY: '-10vh',
    angle: '-10deg',
    size: '0.11rem',
    delay: '-7s',
    duration: '7.9s',
  },
  {
    startX: '-0.5vw',
    startY: '-1.5vh',
    endX: '-36vw',
    endY: '-42vh',
    angle: '-130deg',
    size: '0.08rem',
    delay: '-4.1s',
    duration: '8.6s',
  },
  {
    startX: '0.5vw',
    startY: '-1.5vh',
    endX: '36vw',
    endY: '-43vh',
    angle: '-50deg',
    size: '0.09rem',
    delay: '-1.5s',
    duration: '7.8s',
  },
  {
    startX: '-0.5vw',
    startY: '1.5vh',
    endX: '-38vw',
    endY: '40vh',
    angle: '134deg',
    size: '0.1rem',
    delay: '-6.9s',
    duration: '8.9s',
  },
  {
    startX: '0.5vw',
    startY: '1.5vh',
    endX: '39vw',
    endY: '39vh',
    angle: '45deg',
    size: '0.08rem',
    delay: '-2.7s',
    duration: '8.2s',
  },
  {
    startX: '-2.5vw',
    startY: '-0.5vh',
    endX: '-60vw',
    endY: '-18vh',
    angle: '-163deg',
    size: '0.09rem',
    delay: '-5.6s',
    duration: '9.1s',
  },
  {
    startX: '2.5vw',
    startY: '0.5vh',
    endX: '61vw',
    endY: '17vh',
    angle: '16deg',
    size: '0.1rem',
    delay: '-3.6s',
    duration: '8.4s',
  },
  {
    startX: '0vw',
    startY: '-2.5vh',
    endX: '22vw',
    endY: '-55vh',
    angle: '-68deg',
    size: '0.07rem',
    delay: '-7.8s',
    duration: '8.7s',
  },
  {
    startX: '0vw',
    startY: '2.5vh',
    endX: '-21vw',
    endY: '55vh',
    angle: '111deg',
    size: '0.11rem',
    delay: '-0.8s',
    duration: '7.6s',
  },
] as const

function getStarStyle(star: Star): StarStyle {
  return {
    '--star-angle': star.angle,
    '--star-duration': star.duration,
    '--star-end-x': star.endX,
    '--star-end-y': star.endY,
    '--star-start-x': star.startX,
    '--star-start-y': star.startY,
    animationDelay: star.delay,
    height: star.size,
    width: star.size,
  }
}

export function MoonLogoLoader({
  durationMs = 2200,
  onComplete,
}: MoonLogoLoaderProps) {
  const intl = useIntl()
  const [isLeaving, setIsLeaving] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useLayoutEffect(() => {
    if (!isVisible) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isVisible])

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => {
      setIsLeaving(true)
    }, durationMs)
    const removeTimer = window.setTimeout(() => {
      setIsVisible(false)
      onComplete?.()
    }, durationMs + 650)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [durationMs, onComplete])

  if (!isVisible) {
    return null
  }

  return (
    <div
      aria-label={intl.formatMessage({ id: 'loader.label' })}
      aria-live="polite"
      className={`moon-logo-loader fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black text-white transition-opacity duration-700 ${isLeaving ? 'opacity-0' : 'opacity-100'}`}
      role="status"
    >
      <div
        aria-hidden="true"
        className="moon-loader-vignette absolute inset-0"
      />
      <div aria-hidden="true" className="moon-loader-stars absolute inset-0">
        {stars.map((star) => (
          <span
            className="moon-loader-star absolute left-1/2 top-1/2 rounded-full bg-ivory"
            key={`${star.endX}-${star.endY}`}
            style={getStarStyle(star)}
          />
        ))}
      </div>

      <div className="relative grid h-[min(56.7vw,24.75rem)] w-[min(56.7vw,24.75rem)] place-items-center">
        <div
          aria-hidden="true"
          className="moon-loader-axis absolute left-1/2 top-1/2 h-px w-[136%] -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(90deg,transparent_0%,rgba(244,239,231,0.36)_10%,rgba(244,239,231,0.36)_90%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="moon-loader-outer-ring absolute inset-[0.85rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="moon-loader-orbit absolute inset-0 rounded-full border border-white/16"
        >
          {moonPhases.map((phaseFill, index) => {
            const angle = (360 / moonPhases.length) * index

            return (
              <span
                aria-hidden="true"
                className="moon-loader-phase absolute left-1/2 top-1/2 grid h-9 w-9 place-items-center rounded-full border border-[rgba(244,239,231,0.45)] bg-[rgba(10,8,8,0.72)] shadow-[0_0_24px_rgba(0,0,0,0.35)] sm:h-10 sm:w-10"
                key={phaseFill}
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * min(28.35vw, 12.38rem))) rotate(-${angle}deg)`,
                }}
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
            )
          })}
        </div>

        <div
          aria-hidden="true"
          className="moon-loader-inner-ring absolute h-[min(33.5vw,14.6rem)] w-[min(33.5vw,14.6rem)] rounded-full border border-white/18"
        />

        <p className="absolute left-1/2 top-[calc(50%-.9rem)] -translate-x-1/2 text-[0.55rem] uppercase tracking-[0.35em] text-white/60">
          Art of Corr
        </p>
      </div>
    </div>
  )
}
