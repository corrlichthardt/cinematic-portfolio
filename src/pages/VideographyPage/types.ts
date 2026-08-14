import type { IntlShape } from 'react-intl'

export type VideoEntry = {
  id: string
  titleMessageId: string
  publishedAt: string
  descriptionMessageId: string
}

export type VideoTimelineMetaProps = {
  title: string
  yearLabel: string
  className?: string
}

export type LocalizedVideoEntry = VideoEntry & {
  description: string
  title: string
  yearLabel: string
}

export type VideoTimelineProps = {
  activeVideoId: string | null
  intl: IntlShape
  onSelectVideo: (videoId: string) => void
}

export type VideoTimelineItemProps = {
  isActive: boolean
  isLeft: boolean
  nowPlayingLabel: string
  onSelectVideo: (videoId: string) => void
  playOnPageLabel: string
  video: LocalizedVideoEntry
}

export type VideoThumbnailProps = {
  video: LocalizedVideoEntry
}

export type VideoPlayerOverlayProps = {
  activeVideo: LocalizedVideoEntry
  onClose: () => void
  playerLabel: string
  closeLabel: string
}
