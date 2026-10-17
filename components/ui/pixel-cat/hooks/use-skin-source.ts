import { useEffect, useState } from "react";
import { getSkinSource, loadSkinSource, type PixelCatSkin } from "../skins";

/** Sprite sheet to draw: a custom sprite, a ready skin, or undefined while a skin loads. */
export function useSkinSource(skin: PixelCatSkin, spriteSrc?: string): string | undefined {
  const ready = spriteSrc || getSkinSource(skin);
  const [, setLoadedSkin] = useState<PixelCatSkin>();

  useEffect(() => {
    if (ready) return;
    let current = true;
    loadSkinSource(skin).then(
      () => current && setLoadedSkin(skin),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [ready, skin]);

  return ready;
}
