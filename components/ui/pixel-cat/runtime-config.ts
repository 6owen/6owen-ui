import { PIXEL_CAT_DEFAULTS } from "./defaults";
import { EMPTY_ZONES } from "./zone-runtime";
import type { PixelCatZone } from "./zones";
import { isPixelCatSeason } from "./seasons";
import type { CatRuntimeState, PixelCatProps } from "./types";

type RuntimeConfigStateFields = Pick<
  CatRuntimeState,
  | "pausedCfg"
  | "followCursorCfg"
  | "sleepEnabledCfg"
  | "bubblePlacementCfg"
  | "bubbleScaleCfg"
  | "soundBasePathCfg"
  | "currentSpeed"
  | "scale"
  | "opacity"
  | "rotationAmount"
  | "idleThresholdMs"
  | "freerunChanceCfg"
  | "freerunDurationCfg"
  | "bubbleEnabledCfg"
  | "bubbleDisplayFramesCfg"
  | "bubbleCooldownFramesCfg"
  | "bubbleChanceCfg"
  | "followDistanceCfg"
  | "animationSpeedCfg"
  | "customBubbleText"
  | "currentRotation"
  | "enableMeow"
  | "soundVolumeCfg"
  | "soundCooldown"
  | "bubbleTimer"
  | "bubbleCooldown"
  | "bubbleVisible"
  | "lastBubbleMsg"
  | "laserPointerCfg"
  | "laserCaught"
  | "chaseCfg"
  | "napWhileTypingCfg"
  | "followFocusCfg"
  | "perchOnHoverCfg"
  | "seasonalCfg"
  | "grabbableCfg"
  | "treatsCfg"
  | "timeOfDayCfg"
  | "affectionCfg"
  | "handlers"
>;

export function defaultRuntimeConfigState(): RuntimeConfigStateFields {
  return {
    pausedCfg: PIXEL_CAT_DEFAULTS.paused,
    followCursorCfg: PIXEL_CAT_DEFAULTS.followCursor,
    sleepEnabledCfg: PIXEL_CAT_DEFAULTS.sleepEnabled,
    bubblePlacementCfg: PIXEL_CAT_DEFAULTS.bubblePlacement,
    bubbleScaleCfg: PIXEL_CAT_DEFAULTS.bubbleScale,
    soundBasePathCfg: PIXEL_CAT_DEFAULTS.soundBasePath,
    currentSpeed: PIXEL_CAT_DEFAULTS.speed,
    scale: PIXEL_CAT_DEFAULTS.scale,
    opacity: PIXEL_CAT_DEFAULTS.opacity,
    rotationAmount: PIXEL_CAT_DEFAULTS.rotationAmount,
    idleThresholdMs: PIXEL_CAT_DEFAULTS.idleThreshold,
    freerunChanceCfg: PIXEL_CAT_DEFAULTS.freerunChance,
    freerunDurationCfg: PIXEL_CAT_DEFAULTS.freerunDuration,
    bubbleEnabledCfg: PIXEL_CAT_DEFAULTS.bubbleEnabled,
    bubbleDisplayFramesCfg: PIXEL_CAT_DEFAULTS.bubbleDisplayFrames,
    bubbleCooldownFramesCfg: PIXEL_CAT_DEFAULTS.bubbleCooldown,
    bubbleChanceCfg: PIXEL_CAT_DEFAULTS.bubbleChance,
    followDistanceCfg: PIXEL_CAT_DEFAULTS.followDistance,
    animationSpeedCfg: PIXEL_CAT_DEFAULTS.animationSpeed,
    customBubbleText: PIXEL_CAT_DEFAULTS.bubbleText,
    currentRotation: 0,
    enableMeow: PIXEL_CAT_DEFAULTS.meow,
    soundVolumeCfg: PIXEL_CAT_DEFAULTS.volume,
    soundCooldown: 0,
    bubbleTimer: 0,
    bubbleCooldown: 0,
    bubbleVisible: false,
    lastBubbleMsg: -1,
    laserPointerCfg: PIXEL_CAT_DEFAULTS.laserPointer,
    laserCaught: false,
    chaseCfg: PIXEL_CAT_DEFAULTS.chase,
    napWhileTypingCfg: PIXEL_CAT_DEFAULTS.napWhileTyping,
    followFocusCfg: PIXEL_CAT_DEFAULTS.followFocus,
    perchOnHoverCfg: PIXEL_CAT_DEFAULTS.perchOnHover,
    seasonalCfg: PIXEL_CAT_DEFAULTS.seasonal,
    grabbableCfg: PIXEL_CAT_DEFAULTS.grabbable,
    treatsCfg: PIXEL_CAT_DEFAULTS.treats,
    timeOfDayCfg: PIXEL_CAT_DEFAULTS.timeOfDay,
    affectionCfg: PIXEL_CAT_DEFAULTS.affection,
    handlers: {},
  };
}

export type CatRuntimeConfig = Pick<
  PixelCatProps,
  | "paused"
  | "followCursor"
  | "sleepEnabled"
  | "bubblePlacement"
  | "bubbleScale"
  | "soundBasePath"
  | "chase"
  | "napWhileTyping"
  | "followFocus"
  | "perchOnHover"
  | "seasonal"
  | "grabbable"
  | "treats"
  | "timeOfDay"
  | "affection"
  | "onPet"
  | "onCatchCursor"
  | "onSleep"
  | "onToss"
  | "onTreat"
> & {
  zones?: readonly PixelCatZone[];
  zoneAttractionChance?: number;
  zoneAttractionDuration?: number;
  speed: number;
  scale: number;
  opacity: number;
  rotationAmount: number;
  idleThreshold: number;
  freerunChance: number;
  freerunDuration: number;
  bubbleEnabled: boolean;
  bubbleDisplayFrames: number;
  bubbleCooldown: number;
  bubbleChance: number;
  followDistance: number;
  animationSpeed: number;
  bubbleText: NonNullable<PixelCatProps["bubbleText"]>;
  meow: boolean;
  volume: number;
  laserPointer: boolean;
};

export function applyRuntimeConfig(state: CatRuntimeState, config: CatRuntimeConfig): void {
  state.pausedCfg = config.paused ?? PIXEL_CAT_DEFAULTS.paused;
  state.followCursorCfg = config.followCursor ?? PIXEL_CAT_DEFAULTS.followCursor;
  state.sleepEnabledCfg = config.sleepEnabled ?? PIXEL_CAT_DEFAULTS.sleepEnabled;
  state.bubblePlacementCfg =
    config.bubblePlacement === "above" || config.bubblePlacement === "below"
      ? config.bubblePlacement
      : PIXEL_CAT_DEFAULTS.bubblePlacement;
  state.bubbleScaleCfg = Number.isFinite(config.bubbleScale)
    ? Math.max(0.5, Math.min(2, config.bubbleScale!))
    : PIXEL_CAT_DEFAULTS.bubbleScale;
  state.soundBasePathCfg = (config.soundBasePath ?? PIXEL_CAT_DEFAULTS.soundBasePath).replace(
    /\/+$/,
    "",
  );
  if (!state.followCursorCfg) {
    state.freerunMode = false;
    state.freerunTimer = 0;
    state.currentPath = [];
    state.pathWaypointIdx = 0;
    state.nekoVelX = 0;
    state.nekoVelY = 0;
  }
  state.zoneState.definitions = config.zones ?? EMPTY_ZONES;
  state.zoneState.chance = Number.isFinite(config.zoneAttractionChance)
    ? Math.max(0, Math.min(1, config.zoneAttractionChance!))
    : PIXEL_CAT_DEFAULTS.zoneAttractionChance;
  state.zoneState.duration = Number.isFinite(config.zoneAttractionDuration)
    ? Math.max(1, Math.min(600, Math.round(config.zoneAttractionDuration! / 100)))
    : PIXEL_CAT_DEFAULTS.zoneAttractionDuration / 100;
  state.currentSpeed = config.speed;
  state.scale = config.scale;
  state.opacity = config.opacity;
  state.rotationAmount = config.rotationAmount;
  state.idleThresholdMs = config.idleThreshold;
  state.freerunChanceCfg = config.freerunChance;
  state.freerunDurationCfg = config.freerunDuration;
  state.bubbleEnabledCfg = config.bubbleEnabled;
  state.bubbleDisplayFramesCfg = config.bubbleDisplayFrames;
  state.bubbleCooldownFramesCfg = config.bubbleCooldown;
  state.bubbleChanceCfg = config.bubbleChance;
  state.followDistanceCfg = config.followDistance;
  state.animationSpeedCfg = config.animationSpeed;
  state.customBubbleText = config.bubbleText;
  state.enableMeow = config.meow;
  state.soundVolumeCfg = config.volume;
  state.laserPointerCfg = config.laserPointer;
  if (!config.laserPointer) {
    state.laserCaught = false;
  }
  state.chaseCfg = config.chase === "cat" ? "cat" : "cursor";
  state.napWhileTypingCfg = config.napWhileTyping ?? PIXEL_CAT_DEFAULTS.napWhileTyping;
  state.followFocusCfg = config.followFocus ?? PIXEL_CAT_DEFAULTS.followFocus;
  state.perchOnHoverCfg = config.perchOnHover ?? PIXEL_CAT_DEFAULTS.perchOnHover;
  if (!state.napWhileTypingCfg) state.typingNap = false;
  if (!state.perchOnHoverCfg) state.perchTarget = null;
  const seasonal = config.seasonal ?? PIXEL_CAT_DEFAULTS.seasonal;
  state.seasonalCfg = typeof seasonal === "boolean" || isPixelCatSeason(seasonal) ? seasonal : true;
  state.grabbableCfg = config.grabbable ?? PIXEL_CAT_DEFAULTS.grabbable;
  state.treatsCfg = config.treats ?? PIXEL_CAT_DEFAULTS.treats;
  state.timeOfDayCfg = config.timeOfDay ?? PIXEL_CAT_DEFAULTS.timeOfDay;
  state.affectionCfg = config.affection ?? PIXEL_CAT_DEFAULTS.affection;
  state.handlers = {
    onPet: config.onPet,
    onCatchCursor: config.onCatchCursor,
    onSleep: config.onSleep,
    onToss: config.onToss,
    onTreat: config.onTreat,
  };
  if (!state.grabbableCfg && state.grab?.phase === "held") state.grab = null;
}
