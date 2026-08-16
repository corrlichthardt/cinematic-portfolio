import type { PhotographyImage } from './types'

function getImageTitle(path: string): string {
  const fileName = path.split('/').at(-1) ?? 'image'

  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
}

export function getPhotographyImages(
  imageModules: Record<string, string>,
): readonly PhotographyImage[] {
  return Object.entries(imageModules)
    .sort(([leftPath], [rightPath]) =>
      leftPath.localeCompare(rightPath, undefined, {
        numeric: true,
        sensitivity: 'base',
      }),
    )
    .map(([path, src]) => ({
      path,
      src,
      title: getImageTitle(path),
    }))
}

export function getGalleryItemClassName(index: number): string {
  if (index % 13 === 0) {
    return 'md:col-span-2 md:row-span-2 min-h-[34rem] lg:min-h-[42rem]'
  }

  if (index % 7 === 0) {
    return 'min-h-[30rem] lg:min-h-[36rem]'
  }

  return 'min-h-[24rem] lg:min-h-[31rem]'
}

export function preloadPhotographyImage(image: PhotographyImage): void {
  if (typeof Image === 'undefined') {
    return
  }

  const preloadImage = new Image()
  preloadImage.decoding = 'async'
  preloadImage.src = image.src
}
