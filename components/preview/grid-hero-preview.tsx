import { GridHero, GridHeroItem } from "../ui/grid-hero"

const styles = `
.grid-hero-demo { width:100%; min-width:0; overflow:hidden; }
.grid-hero-demo .grid-hero-items { padding-block:48px; gap:24px; }
.grid-hero-mock { height:100%; padding:24px; border:1px solid #ffffff80; border-radius:12px; background:#faf9f5; color:#333c36; box-shadow:0 4px 12px #173a2926; }
.grid-hero-mock small { display:block; margin-bottom:28px; font:11px/1.4 "Paper Craft Mono",monospace; letter-spacing:.06em; text-transform:uppercase; color:#7c857e; }
.grid-hero-mock h2 { font-size:21px; font-weight:500; line-height:1.3; margin:0 0 12px; }
.grid-hero-mock p { font-size:14px; line-height:1.6; color:#7c857e; margin:0; }
.grid-hero-mock dl { display:flex; gap:36px; margin:20px 0 0; }
.grid-hero-mock dt { font-size:12px; color:#7c857e; }
.grid-hero-mock dd { margin:6px 0 0; font-size:28px; font-weight:500; line-height:1; }
.grid-hero-mock ul { display:grid; gap:14px; list-style:none; padding:0; margin:0; font-size:14px; }
.grid-hero-mock li { display:flex; align-items:center; gap:10px; }
.grid-hero-mock li::before { content:""; width:6px; height:6px; border-radius:50%; background:#94ad9a; }
.grid-hero-demo.compact { height:260px; position:relative; }
.grid-hero-demo.compact > .grid-hero { width:169.23077%; position:absolute; top:0; left:0; transform:scale(.59); transform-origin:top left; }
`
export default function GridHeroPreview({ compact = false }: { compact?: boolean }) {
  return <div className={`grid-hero-demo ${compact ? "compact" : ""}`}>
    <style>{styles}</style>
    <GridHero height={440} header={{ brandName: "Demo Studio", brandHref: "/", blogHref: "detail.html?doc=introduction", productsHref: "index.html" }} inert={compact}>
      <GridHeroItem label="Project overview" width={230} height={218}>
        <article className="grid-hero-mock"><small>Overview</small><h2>A little workspace.</h2><dl><div><dt>Projects</dt><dd>06</dd></div><div><dt>Ideas</dt><dd>12</dd></div></dl></article>
      </GridHeroItem>
      <GridHeroItem label="Quick note" width={230} height={218} offsetY={20}>
        <article className="grid-hero-mock"><small>Quick note</small><h2>Keep it simple.</h2><p>A few good ideas,<br />a little room to explore.</p></article>
      </GridHeroItem>
      <GridHeroItem label="Next steps" width={230} height={218}>
        <article className="grid-hero-mock"><small>Next up</small><ul><li>Collect inspiration</li><li>Try something new</li><li>Make a little progress</li></ul></article>
      </GridHeroItem>
    </GridHero>
  </div>
}
