"use client"

// Adapted from Bencho Seek (MIT). See seek/SOURCES.md.
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
const springOf = (tune: number) => ({
  k: 0.08 + (tune / 100) * 0.16,
  d: 0.62 + (tune / 100) * 0.2,
});
function useSpring(target: number, tune = 50, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);
  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      setAt(target);
      return;
    }
    const { k, d } = springOf(tune);
    let prev = 0;
    const tick = (t: number) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.02 && Math.abs(vel.current) < 0.02) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [target, tune, instant]);
  return at;
}
import { useElementWidth, useReducedMotion } from "./bencho-motion";
import "./seek.css";
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const SHUT = 64;
const LENS = 28;
const INSET = (SHUT - LENS) / 2;
const CORNER = 32;
const WIDE = 270; // + its 26px of frame fits the 300 standard block width
const SNUG = 240;
export interface SeekProps {
  give?: number; spring?: number; width?: number; corner?: number;
  value?: string; defaultValue?: string; onValueChange?(value: string): void;
  onSearch?(query: string): void;
  placeholder?: string; disabled?: boolean; reducedMotion?: boolean;
  className?: string; style?: CSSProperties; "aria-label"?: string;
}
export function Seek({
  give = 50, spring = 50, width, corner = CORNER,
  value: controlledValue, defaultValue = "", onValueChange, onSearch,
  placeholder = "Search", disabled = false, reducedMotion = false,
  className = "", style, "aria-label": label = "Search",
}: SeekProps = {}) {
  const [snug, setSnug] = useState(
    () => typeof window !== "undefined"
      && window.matchMedia("(max-width: 760px)").matches,
  );
  useEffect(() => {
    const room = window.matchMedia("(max-width: 760px)");
    const read = () => setSnug(room.matches);
    room.addEventListener("change", read);
    return () => {
      room.removeEventListener("change", read);
    };
  }, []);
  const frame = useRef<HTMLDivElement | null>(null);
  const requested = Number.isFinite(width) ? clamp(width!, 240, 400) : (snug ? SNUG : WIDE);
  const available = useElementWidth(frame, requested + 26);
  const span = Math.min(requested, Math.max(SHUT, available - 26));
  const inputId = `seek-${useId().replace(/:/g, "")}`;
  const opener = useRef<HTMLButtonElement>(null);
  const restore = useRef(false);
  const field = useRef<HTMLInputElement | null>(null);
  const beat = useRef(0);
  const rest = useRef(0);
  const [open, setOpen] = useState(false);
  const [press, setPress] = useState(false);
  const [localValue, setLocalValue] = useState(defaultValue);
  const value = controlledValue ?? localValue;
  const setValue = (next: string) => { if (controlledValue === undefined) setLocalValue(next); onValueChange?.(next); };
  const [busy, setBusy] = useState(false);
  const [lean, setLean] = useState({ x: 0, y: 0 });
  const still = useReducedMotion(reducedMotion);
  useEffect(() => () => {
    window.clearTimeout(beat.current);
    window.clearTimeout(rest.current);
  }, []);
  const target = open ? Math.max(SHUT, span) : SHUT;
  const w = useSpring(target, clamp(Number.isFinite(spring) ? spring : 50, 0, 100), still);
  const p = clamp((w - SHUT) / Math.max(1, Math.max(SHUT, span) - SHUT), 0, 1);
  useEffect(() => {
    const el = frame.current;
    if (!el || open || still || disabled) { setLean({ x: 0, y: 0 }); return; }
    let raf = 0;
    let at = { x: 0, y: 0 };
    const publish = () => { raf = 0; setLean(at); };
    const read = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const k = b.width / (el.offsetWidth || b.width) || 1;
      const dx = (e.clientX - (b.left + b.width / 2)) / k;
      const dy = (e.clientY - (b.top + b.height / 2)) / k;
      const d = Math.hypot(dx, dy);
      const R = 110;
      if (d > R) {
        if (at.x || at.y) { at = { x: 0, y: 0 }; if (!raf) raf = requestAnimationFrame(publish); }
        return;
      }
      const pull = (1 - d / R) ** 1.4 * (2 + (clamp(Number.isFinite(give) ? give : 50, 0, 100) / 100) * 5);
      at = { x: (dx / (d || 1)) * pull, y: (dy / (d || 1)) * pull };
      if (!raf) raf = requestAnimationFrame(publish);
    };
    const gone = () => { at = { x: 0, y: 0 }; if (!raf) raf = requestAnimationFrame(publish); };
    const scope = el.closest<HTMLElement>("[data-seek-scope]") ?? el;
    scope.addEventListener("pointermove", read, { passive: true });
    scope.addEventListener("pointerleave", gone);
    return () => {
      scope.removeEventListener("pointermove", read);
      scope.removeEventListener("pointerleave", gone);
      cancelAnimationFrame(raf);
    };
  }, [open, give, still, disabled]);
  const start = () => {
    if (open || disabled) return;
    setPress(true);
    window.clearTimeout(beat.current);
    beat.current = window.setTimeout(() => {
      setPress(false);
      setOpen(true);
    }, still ? 0 : 90);
  };
  useEffect(() => {
    if (disabled) { window.clearTimeout(beat.current); setPress(false); }
  }, [disabled]);
  useLayoutEffect(() => {
    if (open) field.current?.focus({ preventScroll: true });
    else if (restore.current) { restore.current = false; opener.current?.focus(); }
  }, [open]);
  const away = () => {
    if (value.trim()) return;
    setOpen(false);
  };
  const tapped = () => {
    setBusy(true);
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setBusy(false), 340);
  };
  return (
    <div
      className={`seek ${className}`}
      ref={frame}
      data-open={open}
      data-press={press}
      data-busy={busy}
      data-flat={still || undefined}
      style={{
        "--seek-r": `${clamp(Number.isFinite(corner) ? corner : CORNER, 0, CORNER)}px`,
        "--w": `${w.toFixed(2)}px`,
        "--p": p.toFixed(3),
        "--say": clamp((p - 0.55) / 0.45, 0, 1).toFixed(3),
        "--lx": `${lean.x.toFixed(2)}px`,
        "--ly": `${lean.y.toFixed(2)}px`,
        "--inset": `${INSET}px`,
        "--lens": `${LENS}px`,
        "--shut": `${SHUT}px`,
        "--frame": `${requested + 26}px`,
        ...style,
        "--frameh": `${SHUT + 40}px`,
      } as React.CSSProperties}
    >
      <div className="seek-skin">

        <svg className="seek-lens" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="7.6" cy="7.6" r="5.4" />
          <path d="M11.6 11.6 L15.4 15.4" />
        </svg>
        <input
          id={inputId}
          ref={field}
          className="seek-field"
          type="search"
          value={value}
          placeholder={placeholder}
          aria-label={label}
          disabled={disabled}
          aria-hidden={!open || undefined}
          tabIndex={open ? 0 : -1}
          onChange={(e) => { setValue(e.target.value); tapped(); }}
          onBlur={away}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); onSearch?.(value); return; }
            if (e.key !== "Escape") return;
            e.preventDefault();
            restore.current = true;
            setValue("");
            setOpen(false);
            field.current?.blur();
          }}
        />

        {!open && (
          <button ref={opener} type="button" className="seek-hit" disabled={disabled} aria-label={label} aria-expanded={open} aria-controls={inputId} onClick={start} />
        )}
      </div>
    </div>
  );
}
