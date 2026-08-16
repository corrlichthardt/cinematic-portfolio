import { useCallback, useEffect, useState } from 'react'
import { useIntl } from 'react-intl'
import { ScrollToTopButton } from '../../components/atoms/ScrollToTopButton'
import { PageHeader } from '../../components/molecules/PageHeader'
import {
  getGalleryItemClassName,
  getPhotographyImages,
  preloadPhotographyImage,
} from './photographyPageUtils'
import type { PhotographyImage } from './types'

const heroImagePath = '../../assets/photography/16_website.jpg'

const imageModules = import.meta.glob<string>(
  '../../assets/photography/*.{jpg,JPG,jpeg,JPEG}',
  {
    eager: true,
    import: 'default',
  },
)

const photographyImages = getPhotographyImages(imageModules)

const heroImage =
  photographyImages.find((image) => image.path === heroImagePath) ??
  photographyImages[0]

const galleryImages = photographyImages.filter(
  (image) => image.path !== heroImage?.path,
)

export function PhotographyPage() {
  const intl = useIntl()
  const title = intl.formatMessage({ id: 'page.photography.title' })
  const [selectedImageIndex, setSelectedImageIndex] = useState<
    number | undefined
  >()
  const selectedImage =
    selectedImageIndex === undefined
      ? undefined
      : galleryImages[selectedImageIndex]
  const getLocalizedImageAlt = useCallback(
    (image: PhotographyImage) =>
      intl.formatMessage(
        { id: 'page.photography.imageAlt' },
        { image: image.title },
      ),
    [intl],
  )
  const showImageAtOffset = useCallback((offset: number) => {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === undefined || galleryImages.length === 0) {
        return currentIndex
      }

      return (
        (currentIndex + offset + galleryImages.length) % galleryImages.length
      )
    })
  }, [])

  useEffect(() => {
    if (!selectedImage) {
      return undefined
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedImageIndex(undefined)
      }

      if (event.key === 'ArrowLeft') {
        showImageAtOffset(-1)
      }

      if (event.key === 'ArrowRight') {
        showImageAtOffset(1)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedImage, showImageAtOffset])

  useEffect(() => {
    if (selectedImageIndex === undefined || galleryImages.length === 0) {
      return
    }

    const imageIndexesToPreload = [
      selectedImageIndex,
      (selectedImageIndex + 1) % galleryImages.length,
      (selectedImageIndex - 1 + galleryImages.length) % galleryImages.length,
    ]

    imageIndexesToPreload.forEach((imageIndex) => {
      preloadPhotographyImage(galleryImages[imageIndex])
    })
  }, [selectedImageIndex])

  useEffect(() => {
    if (!selectedImage) {
      return undefined
    }

    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    const previousBodyOverscrollBehavior =
      document.body.style.overscrollBehavior

    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'contain'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.body.style.overscrollBehavior = previousBodyOverscrollBehavior
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [selectedImage])

  return (
    <main className="min-h-screen bg-[#050505] text-ivory">
      <div className="flex w-full flex-col bg-black shadow-hero">
        <PageHeader
          eyebrowMessageId="page.photography.eyebrow"
          titleMessageId="page.photography.title"
        />

        {heroImage ? (
          <section
            aria-label={title}
            className="relative min-h-[68vh] overflow-hidden"
          >
            <img
              alt={intl.formatMessage({
                id: 'page.photography.heroImageAlt',
              })}
              className="h-[68vh] min-h-[30rem] w-full object-cover"
              decoding="async"
              fetchPriority="high"
              loading="eager"
              src={heroImage.src}
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-x-8 top-1/2 mx-auto max-w-4xl -translate-y-1/2 text-center text-white">
              <p className="text-[0.55rem] uppercase tracking-[0.45em] text-white/80">
                {intl.formatMessage({
                  id: 'page.photography.heroDescription',
                })}
              </p>
            </div>
          </section>
        ) : null}

        <section
          aria-label={intl.formatMessage({
            id: 'page.photography.galleryLabel',
          })}
          className="grid grid-flow-dense gap-1 bg-black p-1 sm:gap-1.5 sm:p-1.5 md:grid-cols-2 xl:grid-cols-3"
        >
          {galleryImages.map((image, index) => (
            <figure
              className={`m-0 overflow-hidden bg-ink ${getGalleryItemClassName(index)}`}
              key={image.src}
            >
              <button
                aria-label={intl.formatMessage(
                  { id: 'page.photography.openImage' },
                  { image: getLocalizedImageAlt(image) },
                )}
                className="group h-full w-full cursor-zoom-in border-0 bg-transparent p-0"
                data-native-cursor="zoom-in"
                onClick={() => {
                  setSelectedImageIndex(index)
                }}
                type="button"
              >
                <img
                  alt={getLocalizedImageAlt(image)}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  decoding="async"
                  loading="lazy"
                  src={image.src}
                />
              </button>
            </figure>
          ))}
        </section>

        <footer className="flex min-h-28 items-end justify-between gap-6 px-6 py-8 text-[0.52rem] uppercase text-white/70 sm:px-8 lg:px-12">
          <span className="text-white">{title}</span>
        </footer>
      </div>

      <ScrollToTopButton />

      {selectedImage ? (
        <div
          aria-label={getLocalizedImageAlt(selectedImage)}
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-black/95 p-4 sm:p-8"
          role="dialog"
        >
          <button
            aria-label={intl.formatMessage({
              id: 'page.photography.closeImage',
            })}
            className="absolute right-4 top-4 h-11 w-11 cursor-pointer border border-white/30 bg-black/60 text-xl leading-none text-white transition hover:border-white sm:right-8 sm:top-8"
            onClick={() => {
              setSelectedImageIndex(undefined)
            }}
            type="button"
          >
            &times;
          </button>
          <button
            aria-label={intl.formatMessage({
              id: 'page.photography.previousImage',
            })}
            className="absolute bottom-5 left-4 z-10 min-h-11 border border-white/30 bg-black/60 px-4 text-[0.62rem] uppercase leading-none tracking-[0.3em] text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-auto sm:left-8 sm:top-1/2 sm:min-h-12 sm:-translate-y-1/2 sm:px-5"
            onClick={() => {
              showImageAtOffset(-1)
            }}
            type="button"
          >
            {intl.formatMessage({
              id: 'page.photography.previousImage',
            })}
          </button>
          <button
            aria-label={intl.formatMessage({
              id: 'page.photography.nextImage',
            })}
            className="absolute bottom-5 right-4 z-10 min-h-11 border border-white/30 bg-black/60 px-4 text-[0.62rem] uppercase leading-none tracking-[0.3em] text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-auto sm:right-8 sm:top-1/2 sm:min-h-12 sm:-translate-y-1/2 sm:px-5"
            onClick={() => {
              showImageAtOffset(1)
            }}
            type="button"
          >
            {intl.formatMessage({
              id: 'page.photography.nextImage',
            })}
          </button>
          <button
            aria-label={intl.formatMessage({
              id: 'page.photography.closeImage',
            })}
            className="absolute inset-0 -z-10 cursor-zoom-out border-0 bg-transparent"
            data-native-cursor="zoom-out"
            onClick={() => {
              setSelectedImageIndex(undefined)
            }}
            type="button"
          />
          <img
            alt={getLocalizedImageAlt(selectedImage)}
            className="max-h-[92vh] max-w-full object-contain"
            decoding="async"
            fetchPriority="high"
            key={selectedImage.src}
            loading="eager"
            src={selectedImage.src}
          />
        </div>
      ) : null}
    </main>
  )
}
