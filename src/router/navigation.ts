import type { MoonNavigationConfig, SideNavigationConfig } from './types'

export const moonNavigationRoutes: readonly MoonNavigationConfig[] = [
  {
    path: '/photography',
    labelId: 'moon.photography',
    phaseFill: 'linear-gradient(90deg, #f4efe7 50%, #0d0a0a 50%)',
    angle: -90,
  },
  {
    path: '/videography',
    labelId: 'moon.videography',
    phaseFill:
      'radial-gradient(circle at 78% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
    angle: -45,
  },
  {
    path: '/websites',
    labelId: 'moon.websites',
    phaseFill: '#f4efe7',
    angle: 0,
  },
  {
    path: '/services',
    labelId: 'moon.services',
    phaseFill:
      'radial-gradient(circle at 22% 50%, #0d0a0a 0 48%, transparent 49%), #f4efe7',
    angle: 45,
  },
  {
    path: '/about',
    labelId: 'moon.about',
    phaseFill: 'linear-gradient(90deg, #0d0a0a 50%, #f4efe7 50%)',
    angle: 90,
  },
  {
    path: '/contact',
    labelId: 'moon.contact',
    phaseFill:
      'radial-gradient(circle at 72% 50%, #f4efe7 0 48%, transparent 49%), #0d0a0a',
    angle: 135,
  },
  {
    path: '/shop',
    labelId: 'moon.shop',
    phaseFill: '#0d0a0a',
    angle: 180,
  },
] as const

export const sideNavigationRoutes: readonly SideNavigationConfig[] = [
  {
    path: '/about',
    labelId: 'side.about',
  },
  {
    path: '/contact',
    labelId: 'side.contact',
  },
] as const
