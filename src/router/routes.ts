import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import { HomePage } from '../pages/HomePage'
import { PhotographyPage } from '../pages/PhotographyPage'
import { WebsitesPage } from '../pages/WebsitesPage'
import { ServicesPage } from '../pages/ServicesPage'
import { ShopPage } from '../pages/ShopPage'
import { VideographyPage } from '../pages/VideographyPage'
import type { AppRouteConfig } from './types'

export const routes: readonly AppRouteConfig[] = [
  {
    path: '/',
    Component: HomePage,
  },
  {
    path: '/photography',
    Component: PhotographyPage,
  },
  {
    path: '/videography',
    Component: VideographyPage,
  },
  {
    path: '/websites',
    Component: WebsitesPage,
  },
  {
    path: '/about',
    Component: AboutPage,
  },
  {
    path: '/contact',
    Component: ContactPage,
  },
  {
    path: '/services',
    Component: ServicesPage,
  },
  {
    path: '/shop',
    Component: ShopPage,
  },
] as const
