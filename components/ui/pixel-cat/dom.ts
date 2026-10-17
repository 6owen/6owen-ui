import { CELL_SIZE, debugColor, TILE } from "./constants";
import type { CatRuntimeState } from "./types";

export interface BubbleElements {
  wrapper: HTMLDivElement;
  textEl: HTMLDivElement;
  tailWrap: HTMLDivElement;
}

export function createCatElement(state: CatRuntimeState, zIndex: number): HTMLDivElement {
  const el = document.createElement("div");
  // The first cat receives the primary id; every cat carries data-pixel-cat-cat.
  if (!document.getElementById("pixel-cat-react")) el.id = "pixel-cat-react";
  el.setAttribute("data-pixel-cat-cat", "");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = [
    `width:${TILE}px`,
    `height:${TILE}px`,
    "position:fixed",
    "pointer-events:none",
    "image-rendering:pixelated",
    `left:${state.nekoPosX - TILE / 2}px`,
    `top:${state.nekoPosY - TILE / 2}px`,
    `z-index:${zIndex}`,
    "background-repeat:no-repeat",
    "background-size:256px 128px",
    "transform:scale(1)",
    "opacity:1",
  ].join(";");
  return el;
}

const SVG_NS = "http://www.w3.org/2000/svg";

export function createDebugSVG(zIndex: number): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = [
    "position:fixed",
    "top:0",
    "left:0",
    "width:100vw",
    "height:100vh",
    "pointer-events:none",
    `z-index:${zIndex - 1}`,
    "display:none",
  ].join(";");

  const defs = document.createElementNS(SVG_NS, "defs");
  const pattern = document.createElementNS(SVG_NS, "pattern");
  pattern.id = "pixel-cat-grid";
  pattern.setAttribute("width", String(CELL_SIZE));
  pattern.setAttribute("height", String(CELL_SIZE));
  pattern.setAttribute("patternUnits", "userSpaceOnUse");
  const patternRect = document.createElementNS(SVG_NS, "rect");
  patternRect.setAttribute("width", String(CELL_SIZE));
  patternRect.setAttribute("height", String(CELL_SIZE));
  patternRect.setAttribute("fill", "none");
  patternRect.setAttribute("stroke", debugColor.gridStroke);
  patternRect.setAttribute("stroke-width", "0.5");
  pattern.appendChild(patternRect);
  defs.appendChild(pattern);
  svg.appendChild(defs);

  const gridBg = document.createElementNS(SVG_NS, "rect");
  gridBg.setAttribute("width", "100%");
  gridBg.setAttribute("height", "100%");
  gridBg.setAttribute("fill", "url(#pixel-cat-grid)");
  svg.appendChild(gridBg);

  const blockedGroup = document.createElementNS(SVG_NS, "g");
  blockedGroup.id = "pixel-cat-blocked";
  svg.appendChild(blockedGroup);

  const obstacleGroup = document.createElementNS(SVG_NS, "g");
  obstacleGroup.id = "pixel-cat-obstacles";
  svg.appendChild(obstacleGroup);

  const pathGroup = document.createElementNS(SVG_NS, "g");
  pathGroup.id = "pixel-cat-path";
  svg.appendChild(pathGroup);

  return svg;
}

export function createBubble(zIndex: number): BubbleElements {
  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-pixel-cat-bubble", "");
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.cssText = [
    "position:fixed",
    "pointer-events:none",
    `z-index:${zIndex}`,
    "opacity:0",
    "transition:opacity 0.1s steps(2, end)",
    "transform:translateX(-50%)",
    "display:flex",
    "flex-direction:column",
    "align-items:center",
    "outline:none",
  ].join(";");

  // Two nested, clipped surfaces form a 2px stepped outline. Keep text in its
  // own element: the animation replaces textContent whenever a new thought appears.
  const frame = document.createElement("div");
  frame.style.cssText = [
    "padding:2px",
    "background:var(--pixel-cat-border, #202020)",
    "clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)",
  ].join(";");
  const bubble = document.createElement("div");
  bubble.style.cssText = [
    "padding:6px 8px",
    "border-radius:0",
    "box-sizing:border-box",
    "font-size:9px",
    "line-height:1.4",
    "font-weight:500",
    "font-family:var(--pixel-cat-font, ui-monospace), monospace",
    "color:var(--pixel-cat-foreground, #202020)",
    "background-color:var(--pixel-cat-background, #fff)",
    "clip-path:polygon(2px 0,calc(100% - 2px) 0,calc(100% - 2px) 2px,100% 2px,100% calc(100% - 2px),calc(100% - 2px) calc(100% - 2px),calc(100% - 2px) 100%,2px 100%,2px calc(100% - 2px),0 calc(100% - 2px),0 2px,2px 2px)",
    "max-width:150px",
    "width:max-content",
    "white-space:normal",
    "word-break:break-word",
    "outline:none",
  ].join(";");
  frame.appendChild(bubble);
  wrapper.appendChild(frame);

  const tailWrap = document.createElement("div");
  tailWrap.style.cssText = "position:relative;line-height:0;flex-shrink:0;outline:none;";

  const tailSvg = document.createElementNS(SVG_NS, "svg");
  tailSvg.setAttribute("width", "14");
  tailSvg.setAttribute("height", "8");
  tailSvg.setAttribute("viewBox", "0 0 14 8");
  tailSvg.setAttribute("shape-rendering", "crispEdges");
  tailSvg.setAttribute("overflow", "visible");
  tailSvg.style.cssText = "display:block;outline:none;";

  const tailPath = document.createElementNS(SVG_NS, "path");
  tailPath.setAttribute("d", "M0 0H14V2H12V4H10V6H8V8H6V6H4V4H2V2H0Z");
  tailPath.setAttribute("fill", "var(--pixel-cat-border, #202020)");
  tailSvg.appendChild(tailPath);
  const tailFill = document.createElementNS(SVG_NS, "path");
  tailFill.setAttribute("d", "M2 0H12V2H10V4H8V6H6V4H4V2H2Z");
  tailFill.setAttribute("fill", "var(--pixel-cat-background, #fff)");
  tailSvg.appendChild(tailFill);
  tailWrap.appendChild(tailSvg);

  wrapper.appendChild(tailWrap);

  return { wrapper, textEl: bubble, tailWrap };
}

export function createDebugHUD(): HTMLDivElement {
  const hud = document.createElement("div");
  hud.setAttribute("aria-hidden", "true");
  hud.style.cssText = [
    "pointer-events:none",
    "font-family:var(--font-mono), monospace",
    "font-size:11px",
    "line-height:1.6",
    "padding:10px 14px",
    "border-radius:6px",
    `background-color:${debugColor.panelBg}`,
    `border:1px solid ${debugColor.panelBorder}`,
    `color:${debugColor.panelText}`,
    "width:190px",
  ].join(";");
  return hud;
}
