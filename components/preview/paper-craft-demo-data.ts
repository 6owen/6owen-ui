import type { CareerReceiptRow } from "../ui/career-receipt"

// Fictional demo content. No personal portrait, résumé, handles or contact data.
const svgData = (body: string, viewBox = "0 0 100 100") =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`)}`
const portrait = svgData(`<defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#202020"/></pattern></defs><rect width="496" height="344" fill="#f4f4f1"/><rect width="496" height="344" fill="url(#dots)" opacity=".45"/><circle cx="409" cy="60" r="26" fill="#fff" stroke="#202020" stroke-width="3"/><path d="M0 253 85 158 172 228 263 135 367 240 438 194 496 252V344H0Z" fill="#d9d9d4" stroke="#202020" stroke-width="3"/><path d="M138 344q-7-95 76-112h75q73 17 68 112" fill="#252525"/><path d="M184 190q-31-111-1-122 31-9 47 95m29-2q18-96 50-92 29 7-6 120" fill="#fff" stroke="#202020" stroke-width="5"/><ellipse cx="248" cy="209" rx="78" ry="64" fill="#fff" stroke="#202020" stroke-width="5"/><circle cx="222" cy="205" r="5"/><circle cx="274" cy="205" r="5"/><path d="m241 223 7 5 7-5m-7 5v8m-16 1q16 14 32 0" fill="none" stroke="#202020" stroke-width="3" stroke-linecap="round"/><path d="m172 320 144-34m-135 5 122 34" stroke="#fff" stroke-width="2" opacity=".4"/><path d="M42 72h25m-12-12v24m312 60h19m-9-9v18" stroke="#202020" stroke-width="3"/>`, "0 0 496 344")
const logos = {
  flower: svgData('<g fill="#000"><ellipse cx="50" cy="50" rx="18" ry="43"/><ellipse cx="50" cy="50" rx="18" ry="43" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="18" ry="43" transform="rotate(120 50 50)"/></g><circle cx="50" cy="50" r="11" fill="#fff"/>'),
  orbit: svgData('<g fill="none" stroke="#000" stroke-width="8"><circle cx="50" cy="50" r="20"/><ellipse cx="50" cy="50" rx="43" ry="16" transform="rotate(-35 50 50)"/></g>'),
  house: svgData('<path d="m8 45 42-35 42 35v45H8Z" fill="#000"/><rect x="39" y="52" width="22" height="38" rx="11" fill="#fff"/>'),
  wave: svgData('<path d="M9 30q14-22 28 0t28 0 28 0M9 52q14-22 28 0t28 0 28 0M9 74q14-22 28 0t28 0 28 0" fill="none" stroke="#000" stroke-width="9"/>'),
}
export const profileDemo = {
  heading: "Studio notes", date: "01.01.2027",
  image: { src: portrait, alt: "A little illustrated rabbit in a mountain landscape" },
  bio: "Hello, I'm Pip, a curious little rabbit collecting ideas from everyday life. I turn scribbles into friendly interfaces, tiny tools and playful experiments. When the sketchbook is closed, you can find me tending a windowsill garden, making tea or getting happily lost on a woodland walk. Always room for one more good idea.",
  items: [
    { label: "Edition", value: "No. 001" }, { label: "Role", value: "Interface Explorer" },
    { label: "Location", value: "Cloud Town" }, { label: "Toolkit", value: "Paper, Pixels, Curiosity" },
    { label: "Hobby", value: "Tea, Plants, Long Walks" }, { label: "Focus on", value: "Small, Useful Things" },
  ],
  links: [
    { label: "Notebook", handle: "pip-studio", href: "https://example.com/notebook" },
    { label: "Playground", handle: "tiny-experiments", href: "https://example.com/playground" },
    { label: "Collection", handle: "little-findings", href: "https://example.com/collection" },
    { label: "Journal", handle: "field-notes", href: "https://example.com/journal" },
  ], email: "hello@example.com",
}
export const careerSummary = "A fictional journey through ideas, pixels & prototypes"
export const careerDemo: CareerReceiptRow[] = [
  { type: "hatch", start: 2026.5, end: 2027 },
  { type: "work", title: "Creative Technologist", company: "Daydream Studio", start: 2024, end: 2026.5, logo: logos.flower },
  { type: "work", title: "Interaction Designer", company: "Little Orbit", start: 2022.5, end: 2024, logo: logos.orbit },
  { type: "work", title: "Product Designer", company: "Paper House", start: 2021, end: 2022.5, logo: logos.house },
  { type: "hatch", start: 2020.25, end: 2021 },
  { type: "work", title: "Interface Designer", company: "Soft Waves", start: 2018.5, end: 2020.25, logo: logos.wave },
  { type: "work", title: "Creative Developer", company: "Tiny Garden", start: 2017.25, end: 2018.5, logo: logos.flower },
  { type: "hatch", start: 2016.75, end: 2017.25 },
  { type: "work", title: "Design Intern", company: "Moon Workshop", start: 2015.5, end: 2016.75, logo: logos.orbit },
  { type: "study", title: "Visual Design & Creative Coding", description: "Made-up Academy · Class of 2015", start: 2014.5, end: 2015.5 },
]
