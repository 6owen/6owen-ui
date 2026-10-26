"use client"

// Adapted from Bencho Sound (MIT). See sound/SOURCES.md.
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Heart, SkipBack, SkipForward } from "lucide-react";
const rate = (speed: number) => 1.6 - (speed / 100) * 1.2;
import { useElementWidth, useReducedMotion } from "./bencho-motion";
import { SOUND_DEMO_COVER } from "./sound-demo";
import "./sound.css";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const BASE = 460;
const QUART = (t: number) => 1 - (1 - t) ** 4;
const FLAT = (t: number) => t;
const SWING = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function useTween(to: number, ms: number, instant = false, ease = QUART) {
  const [at, setAt] = useState(to);
  const cur = useRef(to);
  const raf = useRef(0);
  useEffect(() => {
    if (instant) {
      cur.current = to;
      setAt(to);
      return;
    }
    const from = cur.current;
    if (from === to) return;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      cur.current = from + (to - from) * ease(t);
      setAt(cur.current);
      raf.current = t < 1 ? requestAnimationFrame(step) : 0;
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [to, ms, instant, ease]);
  return at;
}
const W = 260;
const SHUT = 78;
const PAD = 10;
const ART = { s: [40, 64] } as const;
const CORNER = 16;
const CORNER_MAX = 32;
const RAIL_GAP = 22;
const CLOCK_GAP = 8;   
const OPS_GAP = 16;
const RAIL_H = 3;
const CLOCK_H = 10;
const LEAD = 46;       
const RAIL_Y = PAD + ART.s[1] + RAIL_GAP;
const OPS_Y = RAIL_Y + RAIL_H + CLOCK_GAP + CLOCK_H + OPS_GAP + LEAD / 2;
const OPEN = Math.round(OPS_Y + LEAD / 2 + PAD);
const TOTAL = 214;
const PAUSE_L = [6, 4, 10, 4, 10, 20, 6, 20] as const;
const PLAY_L = [6.5, 4, 13.25, 8, 13.25, 16, 6.5, 20] as const;
const PAUSE_R = [14, 4, 18, 4, 18, 20, 14, 20] as const;
const PLAY_R = [13.25, 8, 20, 12, 20, 12, 13.25, 16] as const;
const quad = (a: readonly number[], b: readonly number[], t: number) => {
  let d = "";
  for (let i = 0; i < 8; i += 2)
    d += `${i ? "L" : "M"}${mix(a[i], b[i], t).toFixed(2)} ${mix(
      a[i + 1],
      b[i + 1],
      t,
    ).toFixed(2)}`;
  return `${d}Z`;
};
function Mark({
  playing,
  size,
  still,
}: {
  playing: boolean;
  size: number;
  still: boolean;
}) {
  const t = useTween(playing ? 0 : 1, 300, still, SWING);
  const goo = Math.sin(clamp(t, 0, 1) * Math.PI);
  const pull = 1.6 * goo;
  const tip = (playing ? -9 : 9) * goo;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      strokeLinecap="round"
      style={{
        transformOrigin: "50% 50%",
        transform: `rotate(${tip}deg) scale(${1 - 0.13 * goo}, ${1 + 0.11 * goo})`,
      }}
    >
      <path d={quad(PAUSE_L, PLAY_L, t)} transform={`translate(${pull} 0)`} />
      <path d={quad(PAUSE_R, PLAY_R, t)} transform={`translate(${-pull} 0)`} />
    </svg>
  );
}
const LIKE = 30;
const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export interface SoundProps {
  morph?: number; corner?: number; reducedMotion?: boolean;
  title?: string; artist?: string; cover?: string; duration?: number;
  currentTime?: number; playing?: boolean; liked?: boolean;
  onPlayingChange?(playing: boolean): void;
  onLikedChange?(liked: boolean): void;
  onRestart?(): void; onNext?(): void;
  className?: string; style?: CSSProperties;
}

/** Playback controls; connect the callbacks to your own audio player. */
export function Sound({
  morph = 50, corner = CORNER, reducedMotion = false,
  title = "Alpine light", artist = "Side B", cover = SOUND_DEMO_COVER,
  duration = TOTAL, currentTime, playing, liked: likedProp,
  onPlayingChange, onLikedChange, onRestart, onNext, className = "", style,
}: SoundProps = {}) {
  const frame = useRef<HTMLDivElement>(null);
  const fit = Math.min(1, useElementWidth(frame, W) / W);
  const skin = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [localGoing, setLocalGoing] = useState(false);
  const going = playing ?? localGoing;
  const setGoing = (next: boolean) => { if (playing === undefined) setLocalGoing(next); onPlayingChange?.(next); };
  const [localLiked, setLocalLiked] = useState(false);
  const liked = likedProp ?? localLiked;
  const setLiked = (next: boolean) => { if (likedProp === undefined) setLocalLiked(next); onLikedChange?.(next); };
  const [hidden, setHidden] = useState(false);
  useEffect(() => { const read = () => setHidden(document.hidden); read(); document.addEventListener("visibilitychange", read); return () => document.removeEventListener("visibilitychange", read); }, []);
  const [localAt, setAt] = useState(52);
  const total = Number.isFinite(duration) && duration > 0 ? duration : TOTAL;
  const at = clamp(Number.isFinite(currentTime) ? currentTime! : localAt, 0, total);
  const controlsId = `sound-controls-${useId().replace(/:/g, "")}`;
  const still = useReducedMotion(reducedMotion);
  const dur = BASE * rate(clamp(Number.isFinite(morph) ? morph : 50, 0, 100));
  const cr = clamp(Number.isFinite(corner) ? corner : CORNER, 0, CORNER_MAX);
  const artR = [(cr * ART.s[0]) / ART.s[1], cr] as const;
  const off = PAD * Math.min(1, cr / CORNER);
  const boxR = [artR[0] + off, artR[1] + off] as const;
  const p = useTween(open ? 1 : 0, dur, still);
  const u = useTween(open ? 1 : 0, dur, still, FLAT);
  const swell = Math.sin(Math.PI * clamp(u, 0, 1) ** 1.5);
  const zoom = open ? 1 : 1 - 0.035 * swell;
  useEffect(() => {
    if (!going || currentTime !== undefined || hidden) return;
    const id = window.setInterval(
      () => setAt((s) => (s >= total ? 0 : s + 1)),
      1000,
    );
    return () => window.clearInterval(id);
  }, [going, currentTime, total, hidden]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const el = skin.current;
      if (el && !e.composedPath().includes(el)) setOpen(false);
    };
    const id = window.setTimeout(
      () => document.addEventListener("pointerdown", away),
      0,
    );
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("pointerdown", away);
    };
  }, [open]);
  const art = {
    x: PAD,
    y: PAD,
    s: mix(ART.s[0], ART.s[1], p),
  };
  const h = mix(SHUT, OPEN, p);
  const side = mix(24, 34, p);
  const lead = mix(30, LEAD, p);
  const gap = mix(5, 14, p);
  const opsX = mix(W - PAD - 44, W / 2, p);
  const opsY = mix(PAD + ART.s[0] / 2, OPS_Y, p);
  const late = clamp((p - 0.6) / 0.4, 0, 1);
  const flip = () => {
    setOpen((v) => !v);
  };
  return (
    <div ref={frame} className={`sound-player ${className}`} data-reduced-motion={still || undefined} style={{ width: "100%", maxWidth: W, minWidth: 0, height: OPEN * fit, ...style }} onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); skin.current?.querySelector<HTMLButtonElement>(".sound-player-tap")?.focus(); } }}>
      <div style={{ position: "absolute", width: W, height: OPEN, left: "50%", top: "50%", display: "grid", placeItems: "center", transform: `translate(-50%, -50%) scale(${fit})` }}>
      <div
        className="sound-player-box"
        ref={skin}
        data-open={open || undefined}
        style={{
          width: "100%",
          height: h,
          borderRadius: mix(boxR[0], boxR[1], p),
          scale: zoom,
        }}
      >

        <span
          className="sound-player-art"
          aria-hidden="true"
          style={{
            backgroundImage: `url(${JSON.stringify(cover)})`,
            left: art.x,
            top: art.y,
            width: art.s,
            height: art.s,
            borderRadius: mix(artR[0], artR[1], p),
          }}
        />
        <span
          className="sound-player-say"
          style={{
            left: mix(PAD + ART.s[0] + 10, PAD + ART.s[1] + 10, p),
            top: PAD,
            height: art.s,
            width: mix(94, W - PAD - (PAD + ART.s[1] + 10) - (LIKE + 10), p),
          }}
        >
          <span className="sound-player-title" style={{ fontSize: mix(13, 15.5, p) }}>
            {title}
          </span>
          <span className="sound-player-by" style={{ fontSize: mix(11, 12, p) }}>
            {artist}
          </span>
        </span>


        <span
          className="sound-player-bar"
          style={{
            top: mix(SHUT - PAD - RAIL_H, RAIL_Y, p),
            left: PAD,
            width: W - PAD * 2,
          }}
        >
          <span className="sound-player-rail">
            <span className="sound-player-run" style={{ width: `${(at / total) * 100}%` }} />
          </span>
          <span className="sound-player-clock" style={{ opacity: late }}>
            <span>{clock(at)}</span>
            <span>−{clock(total - at)}</span>
          </span>
        </span>

        <button
          className="sound-player-tap"
          onClick={flip}
          type="button"
          aria-expanded={open}
          aria-controls={controlsId}
          aria-label={open ? "Collapse the player" : "Open the player"}
          style={{
            left: mix(0, PAD, p),
            top: mix(0, PAD, p),
            width: mix(W, W - PAD * 2, p),
            height: mix(SHUT, ART.s[1], p),
            borderRadius: mix(boxR[0], artR[1], p),
          }}
        />

        <button
          className="sound-player-like"
          data-on={liked || undefined}
          type="button"
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from liked songs" : "Add to liked songs"}
          aria-pressed={liked}
          tabIndex={open ? 0 : -1}
          style={{
            left: W - PAD - LIKE,
            top: PAD,
            width: LIKE,
            height: LIKE,
            opacity: late,
            pointerEvents: late > 0.9 ? "auto" : "none",
          }}
        >
          <Heart size={16} strokeWidth={2} fill={liked ? "currentColor" : "none"} />
        </button>
        <span
          id={controlsId}
          className="sound-player-ops"
          style={{ left: opsX, top: opsY, gap }}
        >

          <button
            className="sound-player-op"
            style={{ width: side, height: side }}
            type="button" onClick={() => { setAt(0); onRestart?.(); }}
            aria-label="Restart"
            tabIndex={open ? 0 : -1}
          >
            <SkipBack size={mix(14, 16, p)} strokeWidth={2} />
          </button>
          <button
            className="sound-player-op"
            data-lead
            style={{ width: lead, height: lead }}
            type="button" onClick={() => setGoing(!going)}
            aria-label={going ? "Pause" : "Play"}
            aria-pressed={going}
          >

            <Mark playing={going} size={mix(14, 18, p)} still={still} />
          </button>
          <button
            className="sound-player-op"
            style={{ width: side, height: side }}
            type="button" onClick={() => { setAt(0); onNext?.(); }}
            aria-label="Next"
            tabIndex={open ? 0 : -1}
          >
            <SkipForward size={mix(14, 16, p)} strokeWidth={2} />
          </button>
        </span>
      </div>
      </div>
    </div>
  );
}
