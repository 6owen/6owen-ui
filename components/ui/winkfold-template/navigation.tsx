"use client";

import { useEffect, useSyncExternalStore, type ComponentProps } from "react";

// Query routing keeps a complete template portable on any static or application route.
const pages = new Set(["/", "/library", "/docs", "/sponsor"]);
const eventName = "winkfold-template:navigate";
const subscribe = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(eventName, callback);
  };
};
const readPath = () => {
  const page = `/${new URLSearchParams(window.location.search).get("winkfold-page") ?? ""}`;
  return pages.has(page) ? page : "/";
};
export const usePathname = () => useSyncExternalStore(subscribe, readPath, () => "/");

function routeHref(href: string) {
  const [path, hash] = href.split("#");
  if (!pages.has(path)) return href;
  const url = new URL(typeof window === "undefined" ? "https://template.invalid/" : window.location.href);
  if (path === "/") url.searchParams.delete("winkfold-page");
  else url.searchParams.set("winkfold-page", path.slice(1));
  url.hash = hash ?? "";
  return `${url.pathname}${url.search}${url.hash}`;
}

export function Link({ href = "/", onClick, ...props }: ComponentProps<"a">) {
  return <a {...props} href={routeHref(href)} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === "_blank" || !pages.has(href.split("#")[0])) return;
    event.preventDefault();
    window.history.pushState(null, "", routeHref(href));
    window.dispatchEvent(new Event(eventName));
  }} />;
}

export function RouteScroll({ page }: { page: string }) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [page]);
  return null;
}
