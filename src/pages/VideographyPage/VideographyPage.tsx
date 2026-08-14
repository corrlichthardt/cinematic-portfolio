import { useState } from 'react'
import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import { SidePageLinks } from '../../components/molecules/SidePageLinks'
import lightningBackgroundVideo from '../../assets/video/videography_background.mp4'
import {
  getFallbackThumbnailUrl,
  getHighResolutionThumbnailUrl,
  getLocalizedVideo,
  getVideoCardClassName,
  getVideoConnectorClassName,
  getVideoMarkerClassName,
  getVideoMediaColumnClassName,
  getVideoMetaColumnClassName,
} from './videographyPageUtils'
import type {
  VideoEntry,
  VideoPlayerOverlayProps,
  VideoThumbnailProps,
  VideoTimelineItemProps,
  VideoTimelineMetaProps,
  VideoTimelineProps,
} from './types'

const videos: readonly VideoEntry[] = [
  {
    id: 'wkN0OkDoik8',
    titleMessageId: 'page.videography.video.dreaming.title',
    publishedAt: '2026-06-14T10:49:40+00:00',
    descriptionMessageId: 'page.videography.video.dreaming.description',
  },
  {
    id: 'ZwYyQ5biz8w',
    titleMessageId: 'page.videography.video.server.title',
    publishedAt: '2026-02-14T10:15:41+00:00',
    descriptionMessageId: 'page.videography.video.server.description',
  },
  {
    id: 'Ei6kTTVArJ8',
    titleMessageId: 'page.videography.video.caoine.title',
    publishedAt: '2026-01-25T15:04:32+00:00',
    descriptionMessageId: 'page.videography.video.caoine.description',
  },
  {
    id: 'MWhulV7ocrY',
    titleMessageId: 'page.videography.video.sin.title',
    publishedAt: '2026-01-25T14:40:36+00:00',
    descriptionMessageId: 'page.videography.video.sin.description',
  },
  {
    id: 'YRA1QimfJJM',
    titleMessageId: 'page.videography.video.siren.title',
    publishedAt: '2026-01-25T14:23:27+00:00',
    descriptionMessageId: 'page.videography.video.siren.description',
  },
] as const

function VideoTimelineMeta({
  title,
  yearLabel,
  className,
}: VideoTimelineMetaProps) {
  return (
    <div className={className}>
      <p className="text-[0.75rem] uppercase tracking-[0.34em] text-white/62">
        {yearLabel}
      </p>
      <h2 className="mt-1 text-[0.75rem] uppercase tracking-[0.45em] text-ivory">
        {title}
      </h2>
    </div>
  )
}

function VideoThumbnail({ video }: VideoThumbnailProps) {
  return (
    <div className="overflow-hidden border border-white/8 bg-black">
      <img
        alt={video.title}
        className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = getFallbackThumbnailUrl(video.id)
        }}
        src={getHighResolutionThumbnailUrl(video.id)}
      />
    </div>
  )
}

function VideoTimelineItem({
  isActive,
  isLeft,
  nowPlayingLabel,
  onSelectVideo,
  playOnPageLabel,
  video,
}: VideoTimelineItemProps) {
  return (
    <article className="relative flex flex-col gap-y-4 lg:flex-row lg:items-center">
      <div className={getVideoMediaColumnClassName(isLeft)}>
        <button
          aria-label={video.title}
          className={getVideoCardClassName(isActive)}
          onClick={() => {
            onSelectVideo(video.id)
          }}
          type="button"
        >
          <VideoThumbnail video={video} />

          <VideoTimelineMeta
            className="mt-4 lg:hidden"
            title={video.title}
            yearLabel={video.yearLabel}
          />

          <p className="mt-4 text-[0.55rem] uppercase tracking-[0.45em] text-white/80">
            {video.description}
          </p>

          <p className="mt-5 text-[0.55rem] uppercase tracking-[0.38em] text-white/72 transition group-hover:text-white">
            {isActive ? nowPlayingLabel : playOnPageLabel}
          </p>
        </button>
      </div>

      <div className={getVideoMetaColumnClassName(isLeft)}>
        <div
          aria-hidden="true"
          className={getVideoConnectorClassName(isLeft)}
        />
        <div aria-hidden="true" className={getVideoMarkerClassName(isLeft)} />
        <VideoTimelineMeta
          className={`relative ${isLeft ? 'pl-5' : 'pr-5'}`}
          title={video.title}
          yearLabel={video.yearLabel}
        />
      </div>
    </article>
  )
}

function VideoTimeline({
  activeVideoId,
  intl,
  onSelectVideo,
}: VideoTimelineProps) {
  const nowPlayingLabel = intl.formatMessage({
    id: 'page.videography.nowPlaying',
  })
  const playOnPageLabel = intl.formatMessage({
    id: 'page.videography.playOnPage',
  })

  return (
    <div className="flex flex-col gap-8 lg:gap-4">
      {videos.map((video, index) => {
        const localizedVideo = getLocalizedVideo(video, intl)
        const isActive = video.id === activeVideoId

        return (
          <VideoTimelineItem
            key={video.id}
            isActive={isActive}
            isLeft={index % 2 === 0}
            nowPlayingLabel={nowPlayingLabel}
            onSelectVideo={onSelectVideo}
            playOnPageLabel={playOnPageLabel}
            video={localizedVideo}
          />
        )
      })}
    </div>
  )
}

function VideoPlayerOverlay({
  activeVideo,
  onClose,
  playerLabel,
  closeLabel,
}: VideoPlayerOverlayProps) {
  const embedUrl = `https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`

  return (
    <div
      aria-label={playerLabel}
      aria-modal="true"
      className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/88 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="relative w-[min(92vw,84rem)] cursor-auto bg-black shadow-[0_30px_100px_rgba(0,0,0,0.55)] after:pointer-events-none after:absolute after:inset-0 after:border after:border-white/18"
        onClick={(event) => {
          event.stopPropagation()
        }}
      >
        <button
          aria-label={closeLabel}
          className="flex w-full justify-end border-b border-white/10 px-4 py-3 text-[0.58rem] uppercase tracking-[0.32em] text-white/80 transition hover:text-white"
          onClick={onClose}
          type="button"
        >
          {closeLabel}
        </button>

        <div className="aspect-video w-full bg-black">
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
            referrerPolicy="strict-origin-when-cross-origin"
            src={embedUrl}
            title={activeVideo.title}
          />
        </div>
      </div>
    </div>
  )
}

export function VideographyPage() {
  const intl = useIntl()
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)

  const activeVideo =
    videos.find((video) => video.id === activeVideoId) ?? videos[0]
  const localizedActiveVideo = getLocalizedVideo(activeVideo, intl)

  return (
    <main className="min-h-screen bg-[#050505] text-ivory">
      <div className="relative isolate flex w-full flex-col overflow-hidden bg-black shadow-hero">
        <SidePageLinks />
        <video
          aria-hidden="true"
          autoPlay
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          loop
          muted
          playsInline
          src={lightningBackgroundVideo}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.68)_38%,rgba(5,5,5,0.88)_100%)]"
        />
        <PageHeader
          eyebrowMessageId="page.videography.eyebrow"
          titleMessageId="page.videography.title"
        />

        <section className="mx-auto w-full max-w-7xl px-5 pb-12 pt-12 sm:px-8 lg:px-12">
          <p className="text-[0.55rem] uppercase tracking-[0.45em] text-white/80 text-center">
            {intl.formatMessage({ id: 'page.videography.description' })}
          </p>
        </section>

        <section
          aria-label={intl.formatMessage({
            id: 'page.videography.timelineLabel',
          })}
          className="relative mx-auto w-full max-w-[96rem] px-5 pb-12 pt-4 sm:px-8 lg:px-12"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/65 lg:block"
          />

          <VideoTimeline
            activeVideoId={activeVideoId}
            intl={intl}
            onSelectVideo={setActiveVideoId}
          />
        </section>
      </div>

      <ScrollToTopButton />

      {activeVideoId ? (
        <VideoPlayerOverlay
          activeVideo={localizedActiveVideo}
          closeLabel={intl.formatMessage({
            id: 'page.videography.closeOverlay',
          })}
          onClose={() => setActiveVideoId(null)}
          playerLabel={intl.formatMessage({
            id: 'page.videography.playerOverlay',
          })}
        />
      ) : null}
    </main>
  )
}
