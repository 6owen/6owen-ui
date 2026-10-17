import type { LeafBookProps } from "../ui/leaf-book"

export const summerEdition = {
  "title": "Summer, collected.",
  "pages": [
    {
      "src": "assets/leaf-book/page-01.webp",
      "alt": "Summer collection, photograph 1"
    },
    {
      "src": "assets/leaf-book/page-02.webp",
      "alt": "Summer collection, photograph 2"
    },
    {
      "src": "assets/leaf-book/page-03.webp",
      "alt": "Summer collection, photograph 3"
    },
    {
      "src": "assets/leaf-book/page-04.webp",
      "alt": "Summer collection, photograph 4"
    },
    {
      "src": "assets/leaf-book/page-05.webp",
      "alt": "Summer collection, photograph 5"
    },
    {
      "src": "assets/leaf-book/page-06.webp",
      "alt": "Summer collection, photograph 6"
    },
    {
      "src": "assets/leaf-book/page-07.webp",
      "alt": "Summer collection, photograph 7"
    },
    {
      "src": "assets/leaf-book/page-08.webp",
      "alt": "Summer collection, photograph 8"
    },
    {
      "src": "assets/leaf-book/page-09.webp",
      "alt": "Summer collection, photograph 9"
    },
    {
      "src": "assets/leaf-book/page-10.webp",
      "alt": "Summer collection, photograph 10"
    }
  ],
  "cover": "assets/leaf-book/cover.webp",
  "backCover": "assets/leaf-book/back-cover.webp",
  "binding": "hardcover",
  "surface": {
    "material": "linen",
    "finish": "ink",
    "relief": "assets/leaf-book/linen-relief.png",
    "mask": "assets/leaf-book/surface-mask.png"
  },
  "backSurface": {
    "material": "linen",
    "finish": "ink",
    "relief": "assets/leaf-book/linen-relief.png",
    "mask": "assets/leaf-book/backSurface-mask.png"
  },
  "audio": {
    "soft": "assets/leaf-book/paper-soft.mp3",
    "classic": "assets/leaf-book/paper-classic.mp3",
    "magazine": "assets/leaf-book/paper-magazine.mp3",
    "card": "assets/leaf-book/paper-card.mp3"
  }
} satisfies Pick<LeafBookProps, "title" | "pages" | "cover" | "backCover" | "binding" | "surface" | "backSurface" | "audio">
