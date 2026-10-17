"use client";

import "./pixel-cat.css";
import { createPortal } from "react-dom";

/**
 * Installable React pixel cat. Upstream MIT code and artwork attribution:
 * see pixel-cat/SOURCES.md, pixel-cat/LICENSE.txt and pixel-cat/SKINS.md.
 */

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
  type Ref,
} from "react";
import { LaserCursor } from "./pixel-cat/laser-cursor";
import { useCatAnimation } from "./pixel-cat/hooks/use-cat-animation";
import { usePixelCatPropsSync } from "./pixel-cat/hooks/use-pixel-cat-props-sync";
import { useSkinSource } from "./pixel-cat/hooks/use-skin-source";
import { PIXEL_CAT_DEFAULTS } from "./pixel-cat/defaults";
import { useMotionAllowed, useReducedMotion } from "./pixel-cat/hooks/use-motion-allowed";
import { TILE } from "./pixel-cat/constants";
import { createCatControls, type PixelCatControls } from "./pixel-cat/controls";
import { createInitialCatState } from "./pixel-cat/initial-state";
import { areCatsHidden, onCatsHiddenChange, setCatsHidden } from "./pixel-cat/pack";
import { readPersistedPosition } from "./pixel-cat/persistence";
import type { CatActivityState, CatLiveState, PixelCatProps } from "./pixel-cat/types";

export type { CatActivityState, CatLiveState, PixelCatControls, PixelCatProps };
export type { PixelCatSeason } from "./pixel-cat/seasons";
export type { PixelCatSkin } from "./pixel-cat/skins";
export type { PixelCatZone } from "./pixel-cat/zones";
export { setCatsHidden };
export { PIXEL_CAT_SKINS } from "./pixel-cat/skins";
export { PIXEL_CAT_DEFAULTS } from "./pixel-cat/defaults";

/** The visitor's remembered choice to hide every cat on the site. Pair with setCatsHidden. */
export function useCatsHidden(): boolean {
  return useSyncExternalStore(onCatsHiddenChange, areCatsHidden, () => false);
}

export function PixelCat({
  paused = PIXEL_CAT_DEFAULTS.paused,
  followCursor = PIXEL_CAT_DEFAULTS.followCursor,
  sleepEnabled = PIXEL_CAT_DEFAULTS.sleepEnabled,
  bubblePlacement = PIXEL_CAT_DEFAULTS.bubblePlacement,
  bubbleScale = PIXEL_CAT_DEFAULTS.bubbleScale,
  soundBasePath = PIXEL_CAT_DEFAULTS.soundBasePath,
  storageKey = PIXEL_CAT_DEFAULTS.storageKey,
  zones,
  zoneAttractionChance = PIXEL_CAT_DEFAULTS.zoneAttractionChance,
  zoneAttractionDuration = PIXEL_CAT_DEFAULTS.zoneAttractionDuration,
  skin = PIXEL_CAT_DEFAULTS.skin,
  spriteSrc,
  persistPosition = PIXEL_CAT_DEFAULTS.persistPosition,
  /** One below max so fixed UI can sit above the cat. */
  zIndex = PIXEL_CAT_DEFAULTS.zIndex,
  initialPos,
  speed = PIXEL_CAT_DEFAULTS.speed,
  scale = PIXEL_CAT_DEFAULTS.scale,
  opacity = PIXEL_CAT_DEFAULTS.opacity,
  rotationAmount = PIXEL_CAT_DEFAULTS.rotationAmount,
  idleThreshold = PIXEL_CAT_DEFAULTS.idleThreshold,
  meow = PIXEL_CAT_DEFAULTS.meow,
  onStateChange,
  freerunChance = PIXEL_CAT_DEFAULTS.freerunChance,
  freerunDuration = PIXEL_CAT_DEFAULTS.freerunDuration,
  bubbleEnabled = PIXEL_CAT_DEFAULTS.bubbleEnabled,
  bubbleDisplayFrames = PIXEL_CAT_DEFAULTS.bubbleDisplayFrames,
  bubbleCooldown = PIXEL_CAT_DEFAULTS.bubbleCooldown,
  hueRotate = PIXEL_CAT_DEFAULTS.hueRotate,
  liveStateRef,
  bubbleChance = PIXEL_CAT_DEFAULTS.bubbleChance,
  followDistance = PIXEL_CAT_DEFAULTS.followDistance,
  animationSpeed = PIXEL_CAT_DEFAULTS.animationSpeed,
  bubbleText = PIXEL_CAT_DEFAULTS.bubbleText,
  volume = PIXEL_CAT_DEFAULTS.volume,
  laserPointer = PIXEL_CAT_DEFAULTS.laserPointer,
  reducedMotion = PIXEL_CAT_DEFAULTS.reducedMotion,
  chase = PIXEL_CAT_DEFAULTS.chase,
  napWhileTyping = PIXEL_CAT_DEFAULTS.napWhileTyping,
  followFocus = PIXEL_CAT_DEFAULTS.followFocus,
  perchOnHover = PIXEL_CAT_DEFAULTS.perchOnHover,
  pettable = PIXEL_CAT_DEFAULTS.pettable,
  seasonal = PIXEL_CAT_DEFAULTS.seasonal,
  grabbable = PIXEL_CAT_DEFAULTS.grabbable,
  treats = PIXEL_CAT_DEFAULTS.treats,
  timeOfDay = PIXEL_CAT_DEFAULTS.timeOfDay,
  affection = PIXEL_CAT_DEFAULTS.affection,
  onPet,
  onCatchCursor,
  onSleep,
  onToss,
  onTreat,
  ref,
}: PixelCatProps & {
  /** Imperative controls: goTo, say, sit, follow, pet, and dropTreat. */
  ref?: Ref<PixelCatControls>;
}) {
  const hidden = useCatsHidden();
  const motionAllowed = useMotionAllowed() && !hidden;
  const prefersReducedMotion = useReducedMotion();
  const restingSource = useSkinSource(skin, spriteSrc);
  const elRef = useRef<HTMLDivElement | null>(null);
  const lastStateRef = useRef<CatActivityState>("idle");
  const onStateChangeRef = useRef(onStateChange);

  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  const config = {
    paused,
    followCursor,
    sleepEnabled,
    bubblePlacement,
    bubbleScale,
    soundBasePath,
    zones,
    zoneAttractionChance,
    zoneAttractionDuration,
    speed,
    scale,
    opacity,
    rotationAmount,
    idleThreshold,
    freerunChance,
    freerunDuration,
    bubbleEnabled,
    bubbleDisplayFrames,
    bubbleCooldown,
    bubbleChance,
    followDistance,
    animationSpeed,
    bubbleText,
    meow,
    volume,
    laserPointer: laserPointer && followCursor && !paused,
    chase,
    napWhileTyping,
    followFocus,
    perchOnHover,
    seasonal,
    grabbable,
    treats,
    timeOfDay,
    affection,
    onPet,
    onCatchCursor,
    onSleep,
    onToss,
    onTreat,
  };

  const [initialState] = useState(() => createInitialCatState({ initialPos, ...config }));
  const stateRef = useRef(initialState);
  useImperativeHandle(ref, () => createCatControls(stateRef), []);

  useCatAnimation({
    enabled: motionAllowed,
    stateRef,
    elRef,
    lastStateRef,
    onStateChangeRef,
    liveStateRef,
    persistPosition,
    storageKey,
    zIndex,
    pettable,
  });
  usePixelCatPropsSync(stateRef, elRef, {
    ...config,
    hueRotate,
    skin,
    spriteSrc,
  });

  if (!hidden && prefersReducedMotion && reducedMotion === "rest" && restingSource) {
    return createPortal(
      <RestingCat
        source={restingSource}
        position={(persistPosition && readPersistedPosition(storageKey)) || initialPos}
        scale={scale}
        opacity={opacity}
        hueRotate={hueRotate}
        zIndex={zIndex}
      />,
      document.body,
    );
  }

  return motionAllowed && config.laserPointer ? <LaserCursor zIndex={zIndex} /> : null;
}

/** Still, sleeping cat for visitors who prefer reduced motion. */
function RestingCat({
  source,
  position,
  scale,
  opacity,
  hueRotate,
  zIndex,
}: {
  source: string;
  position?: { x: number; y: number };
  scale: number;
  opacity: number;
  hueRotate: number;
  zIndex: number;
}) {
  const inset = (TILE * scale) / 2 + 16;
  return (
    <div
      data-pixel-cat-rest=""
      aria-hidden="true"
      style={{
        position: "fixed",
        left: position ? position.x - TILE / 2 : undefined,
        top: position ? position.y - TILE / 2 : undefined,
        right: position ? undefined : inset - TILE / 2,
        bottom: position ? undefined : inset - TILE / 2,
        width: TILE,
        height: TILE,
        pointerEvents: "none",
        imageRendering: "pixelated",
        backgroundImage: `url(${JSON.stringify(source)})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "256px 128px",
        // Sleeping frame, matching defaultSpriteSets.sleeping[0].
        backgroundPosition: `-${2 * TILE}px 0`,
        transform: `scale(${scale})`,
        opacity,
        filter: hueRotate ? `hue-rotate(${hueRotate}deg)` : undefined,
        zIndex,
      }}
    />
  );
}

export default PixelCat;
