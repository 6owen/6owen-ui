# Rex Landing Template

This authorized port uses the source site’s original Rex page markup, typography, styles, screenshots, wallpapers, icons and video assets. It includes the product homepage, platform download page, changelog with platform filters, the public documentation navigation, both linked updates, Vision and Privacy. Internal navigation resolves against the exported site. Official app, server and App Store downloads retain their original destinations.

Run the standalone Next.js export from `templates/rex`.

```sh
npm ci
npm run dev
npm run build
```

Start at `/rex/`. The export includes 46 captured pages and three entrance aliases. The 6owen-ui preview serves the same snapshots under `assets/components/rex-site/`.

The preserved markup is in `reference/pages/` and preserves page-level stylesheet ordering from `reference/index.json`. The media package unpacks into local files before development or build. `scripts/interactions.js` provides local navigation, dialogs, changelog filters, client screenshots, documentation search and video playback. The original live terminal emulator and account services remain on the source website. Early-access forms show local preview feedback without sending addresses.

[Rex home](https://www.superlogical.com/rex) · [Download](https://www.superlogical.com/rex/download) · [Changelog](https://www.superlogical.com/rex/changelog) · [Docs](https://www.superlogical.com/rex/docs/)
