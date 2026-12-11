"use client";

import { useEffect, useState } from "react";
import Avatar from "@winkfold/avatars";
import { toJsxAttr } from "../lib/avatar-api";
import CodeBlock from "./code-block";

const PLAYGROUND_VARIANTS = ["doodles", "blocks", "profiles", "bloom"] as const;
const PLAYGROUND_FALLBACK_NAME = "Maria Mitchell";

export function TryNameLabel({ htmlFor }: { htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="wf-docs-try-callout">
      <span className="wf-docs-try-callout-text">Try a name</span>
      <svg viewBox="0 0 46 26" fill="none" aria-hidden="true" className="wf-docs-try-arrow wf-docs-try-arrow-side">
        <path d="M2.5 5.5C15 3.5 25.5 11.5 41.5 17.5" />
        <path d="M36.8 11.8L42 17.7L34.6 19.8" />
      </svg>
      <svg viewBox="0 0 22 18" fill="none" aria-hidden="true" className="wf-docs-try-arrow wf-docs-try-arrow-down">
        <path d="M3.5 3C9.5 3.5 13 8 13.5 14.5" />
        <path d="M9.6 10.9L13.6 15.2L17.2 10.6" />
      </svg>
    </label>
  );
}

export function NamePlayground() {
  const [rawName, setRawName] = useState(PLAYGROUND_FALLBACK_NAME);
  const [variant, setVariant] = useState<(typeof PLAYGROUND_VARIANTS)[number]>("blocks");
  const name = rawName.trim() || PLAYGROUND_FALLBACK_NAME;

  return (
    <div className="wf-docs-try">
      <div className="wf-docs-try-input-wrap">
        <TryNameLabel htmlFor="wf-docs-name-input" />
        <input
          id="wf-docs-name-input"
          type="text"
          className="wf-docs-try-input"
          value={rawName}
          onChange={(e) => setRawName(e.target.value)}
          placeholder="Type a name…"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={48}
        />
      </div>

      <div className="wf-docs-preview-row wf-docs-try-row" role="group" aria-label="Avatar style">
        {PLAYGROUND_VARIANTS.map((option) => (
          <button
            key={option}
            type="button"
            className="wf-docs-preview-item wf-docs-try-pick"
            aria-pressed={variant === option}
            onClick={() => setVariant(option)}
          >
            <span className="wf-docs-try-avatar">
              <Avatar name={name} variant={option} size={56} interactive embedStyles={false} />
            </span>
            <span className="wf-docs-caption">{option}</span>
          </button>
        ))}
      </div>

      <CodeBlock language="tsx" code={`import Avatar from "@winkfold/avatars";\n\n<Avatar name=${toJsxAttr(name)} variant="${variant}" interactive />`} compact />
    </div>
  );
}

export interface DocsTocItem {
  readonly id: string;
  readonly label: string;
}

export function DocsToc({ items }: { items: readonly DocsTocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = headings[0].id;
      const offset = 148;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= offset) current = h.id;
        else break;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = headings[headings.length - 1].id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <aside className="wf-docs-toc">
      <nav className="wf-docs-toc-inner" aria-label="On this page">
        <span className="wf-docs-toc-label">On this page</span>
        <ul className="wf-docs-toc-list">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="wf-docs-toc-link" aria-current={activeId === item.id ? "location" : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
