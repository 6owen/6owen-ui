"use client";

import Avatar, { AvatarGroup } from "@winkfold/avatars";
import catalog from "./avatars.json";
import { PACKS } from "./lib/avatar-packs";
import { useCopied } from "./lib/motion";
import { Link } from "./navigation";
import CodeBlock from "./components/code-block";
import { DocsToc, NamePlayground } from "./components/docs-demos";
import GardenIllustration from "./components/garden-illustration";
import SponsorGardenFooter from "./components/sponsor-garden-footer";
import LinkArrow from "./components/link-arrow";

// Original page sections and class names, reduced to the essentials for a template.
const CROPS = [
  { id: "climbing-peas", x: 61, y: 62, rootX: 61 }, { id: "pea-pods", x: 136, y: 91, rootX: 123 },
  { id: "alpine-strawberries", x: 232, y: 104, rootX: 220 }, { id: "strawberry-runner", x: 316, y: 115, rootX: 295 },
  { id: "young-carrot", x: 410, y: 119, rootX: 420 }, { id: "tall-carrot", x: 496, y: 81, rootX: 487 },
  { id: "little-carrot", x: 558, y: 122, rootX: 545 },
];
const WILDFLOWERS = [
  { id: "blush-spray", x: 33, y: 17, rootX: 13 }, { id: "blue-star", x: 101, y: 54, rootX: 53 },
  { id: "golden-spray", x: 45, y: 104, rootX: 53 }, { id: "coral-poppy", x: 145, y: 97, rootX: 139 },
  { id: "periwinkle-daisy", x: 211, y: 77, rootX: 214 }, { id: "tall-buttercup", x: 337, y: 53, rootX: 346 },
  { id: "little-buttercup", x: 268, y: 104, rootX: 306 }, { id: "field-buttercup", x: 368, y: 104, rootX: 346 },
  { id: "cornflower", x: 461, y: 70, rootX: 445 }, { id: "lavender-buds", x: 407, y: 116, rootX: 441 },
  { id: "orange-cup", x: 554, y: 102, rootX: 545 },
];
const samples = PACKS.map(pack => ({ ...pack, items: catalog.filter(item => item.pack === pack.id).slice(0, 5) }));
const libraryToc = PACKS.map(pack => ({ id: pack.id, label: pack.label }));
const docsToc = [{ id: "installation", label: "Installation" }, { id: "usage", label: "Usage" }, { id: "avatar-group", label: "Avatar group" }];
const USAGE = `import Avatar from "@winkfold/avatars";

export function UserAvatar() {
  return <Avatar name="Maria Mitchell" variant="blocks" size={56} interactive />;
}`;
const GROUP = `import { AvatarGroup } from "@winkfold/avatars";

<AvatarGroup
  names={["Mina", "Jules", "Cleo", "Mae", "Kit", "Theo", "Grace"]}
  size={44}
  max={4}
  shape="circle"
  interactive
/>`;

function LibraryCard({ item }: { item: (typeof catalog)[number] }) {
  const { copied, copy } = useCopied();
  return <li className="wf-lib-card" data-avatar-card={item.id} data-copied={copied ? "true" : undefined}>
    <div className="wf-lib-card-stage">
      <Avatar name={item.name} avatar={item.id} embedStyles={false} shape="circle" size={56} motion="hover" interactive title={item.name} />
    </div>
    <span className="wf-docs-caption wf-lib-card-name">{item.name}</span>
    <div className="wf-lib-card-actions">
      <button type="button" className="wf-lib-mini-link" data-copied={copied ? "true" : undefined}
        onClick={() => copy(`<Avatar avatar="${item.id}" size={56} interactive />`)} aria-label={`Copy JSX for ${item.name}`}>{copied ? "copied" : "copy"}</button>
      <span aria-hidden="true" className="wf-docs-subtitle-sep">·</span>
      <a href={item.src} download={`${item.slug}.svg`} className="wf-lib-mini-link" aria-label={`Download ${item.name} SVG`}>svg</a>
    </div>
    <span className="wf-docs-sr" role="status">{copied ? "Avatar JSX copied to clipboard" : ""}</span>
  </li>;
}

export function LibraryPage() {
  return <main className="wf-docs wf-lib-page">
    <header className="wf-docs-intro">
      <div className="wf-docs-title-group">
        <h1 className="wf-docs-title">Library</h1>
        <div className="wf-docs-subtitle-row"><span>{samples.reduce((total, pack) => total + pack.items.length, 0)} SVGs</span><span className="wf-docs-subtitle-sep">·</span><span>4 packs</span><span className="wf-docs-subtitle-sep">·</span><span>animated &amp; still</span></div>
      </div>
      <p className="wf-docs-summary">A small selection from Doodles, Blocks, Profiles, and Bloom. Copy a component, download an SVG, or jump to the <Link href="/docs" className="wf-docs-link">docs</Link>.</p>
    </header>
    <div className="wf-docs-sections">
      <DocsToc items={libraryToc} />
      {samples.map(pack => <section key={pack.id} className="wf-docs-section" aria-labelledby={pack.id}>
        <div className="wf-lib-pack-head"><div className="wf-lib-pack-title-row">
          <h2 id={pack.id} className="wf-docs-section-title">{pack.label}</h2>
          <span className="wf-docs-prop-default">{pack.items.length} {pack.unit}</span>
        </div></div>
        <ul className="wf-lib-grid" aria-label={`${pack.label} avatars`}>{pack.items.map(item => <LibraryCard key={item.id} item={item} />)}</ul>
      </section>)}
      <p className="wf-docs-lead"><a className="wf-docs-link" href="https://winkfold.akoder.xyz/library" target="_blank" rel="noreferrer">Explore the full original library <LinkArrow /></a></p>
    </div>
    <GardenIllustration source="/library-kitchen-garden.svg" viewBox="0 0 600 154" plants={CROPS} foreground="runners-and-snail" />
  </main>;
}

export function DocsPage() {
  return <main className="wf-docs">
    <header className="wf-docs-intro">
      <div className="wf-docs-title-group"><h1 className="wf-docs-title">Docs</h1>
        <div className="wf-docs-subtitle-row"><code>@winkfold/avatars</code><span className="wf-docs-subtitle-sep">·</span><span>{catalog.length} SVGs</span><span className="wf-docs-subtitle-sep">·</span><span>zero deps</span></div>
      </div>
      <p className="wf-docs-summary">Animated inline SVG avatars for React with deterministic palettes, cursor eye-tracking, and SSR support. Install from <a href="https://www.npmjs.com/package/@winkfold/avatars" target="_blank" rel="noreferrer" className="wf-docs-link">npm</a> and pass any name.</p>
    </header>
    <div className="wf-docs-sections">
      <DocsToc items={docsToc} />
      <section className="wf-docs-section" aria-label="Try a name"><NamePlayground /></section>
      <section className="wf-docs-section" aria-labelledby="installation"><h2 id="installation" className="wf-docs-section-title">Installation</h2><CodeBlock language="bash" code="npm install @winkfold/avatars" /></section>
      <section className="wf-docs-section" aria-labelledby="usage">
        <div className="wf-docs-section-header"><h2 id="usage" className="wf-docs-section-title">Usage</h2><p className="wf-docs-lead">Pass any name, email, or user ID.</p></div>
        <CodeBlock language="tsx" code={USAGE} />
        <div className="wf-docs-preview"><Avatar name="Maria Mitchell" variant="blocks" size={56} interactive title embedStyles={false} /></div>
      </section>
      <section className="wf-docs-section" aria-labelledby="avatar-group">
        <h2 id="avatar-group" className="wf-docs-section-title">Avatar group</h2><CodeBlock language="tsx" code={GROUP} />
        <div className="wf-docs-preview"><AvatarGroup names={["Mina", "Jules", "Cleo", "Mae", "Kit", "Theo", "Grace"]} size={44} max={4} shape="circle" interactive embedStyles={false} /></div>
      </section>
      <p className="wf-docs-lead"><a className="wf-docs-link" href="https://winkfold.akoder.xyz/docs" target="_blank" rel="noreferrer">Read the complete original docs <LinkArrow /></a></p>
    </div>
    <GardenIllustration source="/react-wildflowers.svg" viewBox="0 0 600 154" plants={WILDFLOWERS} />
  </main>;
}

export function SponsorPage() {
  return <main className="wf-docs wf-sponsor">
    <header className="wf-docs-intro"><h1 className="wf-docs-title">Sponsor Winkfold</h1><p className="wf-docs-summary">Support the original open-source project and its creator, Aditya.</p></header>
    <div className="wf-docs-sections">
      <section className="wf-docs-section" aria-labelledby="title-sponsor">
        <h2 id="title-sponsor" className="wf-docs-section-title">Support the project</h2>
        <p className="wf-docs-lead">Winkfold’s code and avatar artwork are MIT licensed. This template preserves the original design. Sponsorship is managed on the original website.</p>
        <a href="https://winkfold.akoder.xyz/sponsor" target="_blank" rel="noreferrer" className="wf-sponsor-slot"><span className="wf-sponsor-action-label">Visit Winkfold sponsorship <LinkArrow /></span></a>
      </section>
      <section className="wf-docs-section" aria-labelledby="buy-me-a-coffee">
        <h2 id="buy-me-a-coffee" className="wf-docs-section-title">Buy me a coffee</h2>
        <p className="wf-docs-lead">If you enjoy using Winkfold, a tip helps Aditya keep making avatars.</p>
        <a href="https://buymeacoffee.com/adikodez" target="_blank" rel="noreferrer" className="wf-sponsor-slot"><span className="wf-sponsor-action-label">Support the original creator <LinkArrow /></span></a>
      </section>
    </div>
    <SponsorGardenFooter />
  </main>;
}
