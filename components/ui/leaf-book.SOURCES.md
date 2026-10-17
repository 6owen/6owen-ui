# Leaf Book source notes

Source: the user-provided local `Summer, collected.html`, titled **Summer, collected. · Leaf**, inspected 2026-10-18. The source-file SHA-256 and extracted asset hashes are recorded in `assets/leaf-book/manifest.json`.

The original edition is a self-contained Three.js book, not a CSS rotation effect. Its page curl, length-preserving sheet geometry, binding curve, hardcover geometry, staged lighting, cover materials, shadows and paper audio were extracted into `leaf-book-engine.js`. The original embedded Three.js bundle was replaced with imports from the existing `three` dependency and its official RoundedBoxGeometry and RectAreaLightUniformsLib add-ons. Engine classes and helper names were expanded for readability; local numerical parameters are preserved.

The React wrapper adds compact optional bottom navigation, scoped keyboard controls, configurable images and settings, accessible page descriptions, a clickable image-only fallback, visibility-triggered loading and cancellable image loading. Scene teardown removes pointer listeners, animation frames, observers, textures, WebGL contexts and audio resources. Shared roughness textures are released after the final scene is disposed. Reduced motion applies to cover, page and viewing-angle transitions.

The preview retains the supplied edition's front/back covers, ten WebP page images, linen relief and finish masks, plus four MP3 paper recordings. The duplicate front/back linen image is stored once. Those assets are demo content and are not embedded in the installable registry item; supply your own image and audio URLs. No separate ownership or license claim is made for the supplied edition's content.

The original Manrope font is embedded in `leaf-book-font.css` to retain the edition's control typography. The source's Three.js MIT and Manrope SIL OFL notices are preserved in `leaf-book.LICENSE.txt`. The original file on the Desktop is not modified.
