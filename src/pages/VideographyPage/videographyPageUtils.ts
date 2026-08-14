import type { IntlShape } from 'react-intl'
import type { LocalizedVideoEntry, VideoEntry } from './types'

export function getHighResolutionThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
}

export function getFallbackThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

export function getLocalizedVideo(
  video: VideoEntry,
  intl: IntlShape,
): LocalizedVideoEntry {
  return {
    ...video,
    description: intl.formatMessage({ id: video.descriptionMessageId }),
    title: intl.formatMessage({ id: video.titleMessageId }),
    yearLabel: intl.formatDate(new Date(video.publishedAt), {
      year: 'numeric',
    }),
  }
}

export function getVideoCardClassName(isActive: boolean): string {
  return `group w-full cursor-pointer border p-4 text-left transition duration-300 ${isActive ? 'border-white bg-white/14 shadow-[0_25px_60px_rgba(0,0,0,0.35)]' : 'border-white/14 bg-black/62 hover:border-white/55 hover:bg-white/10'}`
}

export function getVideoMediaColumnClassName(isLeft: boolean): string {
  return `relative lg:w-1/2 ${isLeft ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'}`
}

export function getVideoMetaColumnClassName(isLeft: boolean): string {
  return `relative hidden lg:flex lg:w-1/2 lg:items-center ${isLeft ? 'lg:order-2 lg:justify-start lg:pl-18 lg:text-left' : 'lg:order-1 lg:justify-end lg:pr-18 lg:text-right'}`
}

export function getVideoConnectorClassName(isLeft: boolean): string {
  return `absolute top-1/2 h-px w-12 -translate-y-1/2 bg-white/55 ${isLeft ? 'left-0' : 'right-0'}`
}

export function getVideoMarkerClassName(isLeft: boolean): string {
  return `absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white bg-black ${isLeft ? 'left-10' : 'right-10'}`
}
