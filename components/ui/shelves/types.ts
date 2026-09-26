// Collection item types from the Postly shelves. See CALI_LICENSE.md.

export interface Book {
  title: string
  author: string
  spineTitle?: string
  spineAuthor?: string
  spineColor: string
  spineInk: string
  /** Optional cover image URL or public asset path. */
  art?: string
  /** intrinsic cover dimensions; the shelf derives its uncropped display width */
  coverWidth?: number
  coverHeight?: number
  /** spine width in px (18–38 looks right) */
  spine?: number
  url?: string
}

export interface VinylRecord {
  title: string
  artist: string
  album: string
  year: number
  genre: string
  spineColor: string
  spineInk: string
  url?: string
  /** Optional sleeve art URL or public asset path. */
  art?: string
}

export type ShelfLocale = "zh" | "en"
