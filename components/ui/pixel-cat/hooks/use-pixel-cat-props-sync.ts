import { useEffect } from "react";
import { useSpriteAppearance } from "./use-sprite-appearance";
import { applyRuntimeConfig, type CatRuntimeConfig } from "../runtime-config";
import { useSkinSource } from "./use-skin-source";
import type { PixelCatSkin } from "../skins";
import type { CatRuntimeState } from "../types";

type SyncableProps = CatRuntimeConfig & {
  hueRotate: number;
  skin: PixelCatSkin;
  spriteSrc?: string;
};

export function usePixelCatPropsSync(
  stateRef: { current: CatRuntimeState },
  elRef: { current: HTMLDivElement | null },
  props: SyncableProps,
) {
  useSpriteAppearance(elRef, useSkinSource(props.skin, props.spriteSrc), props.hueRotate);

  // Reapply after a render, including when the animation DOM is remounted.
  useEffect(() => {
    const state = stateRef.current;
    applyRuntimeConfig(state, props);
    const el = elRef.current;
    if (!el) return;
    el.style.transform = `scale(${props.scale}) rotate(${state.currentRotation}deg)`;
    el.style.opacity = String(props.opacity);
  });
}
