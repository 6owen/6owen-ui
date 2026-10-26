# Build with Fieldwork's terminal editorial language

Build a working webpage for this brief:

- Organization / product: [your name and actual purpose]
- Audience and page goal: [who is reading and what they should do]
- Sections and factual copy: [your content]
- Destinations: [real links, email addresses, and internal routes]
- Stack: [use the existing project's stack, unless specified]

Use the following complete style specification to implement the brief's own content in the chosen stack. Paste it directly into an Agent after filling in the brief above. DESIGN.md is an optional longer reference.

Preserve these constraints:

1. A single left-aligned column, 480px maximum width, with 40px page padding. At 390px the column is 310px wide. Leave the right side of desktop screens empty.
2. Monospaced type, 12px/20px. Masthead: 12px/18px, three short uppercase lines. Headings: the same 12px size, weight 700, uppercase, with muted # / ## prefixes. Use this font stack: BerkeleyMono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace. Centralize the typography values in the project's own style system.
3. Light canvas #F7F7F8 with approximately #070707 text; dark canvas #151516 with approximately #E8E8EA text. Muted heading prefixes are approximately #8E8E95. For exact source colors, define the gray as oklch(65% 0.01 286), light foreground as 95% black mixed with 5% of that gray in sRGB, and dark foreground as 80% white mixed with 20% gray. Follow the system theme. Yellow #FFFF00 with black text is reserved for text selection.
4. Ordinary underlined anchors and vertical text lists. Use 20px / 40px line-based spacing and one 80px masthead pause. Keep surfaces flat and square.
5. No centered oversized hero, pill CTA, card grid, decorative gradients, shadowed panels, or scroll reveal. If the brief requires a form or other unobserved pattern, describe it as an extension.
6. Use semantic headings, paragraphs, lists, and anchors. Wrap long URLs. Use the user's real names and facts. Do not borrow Pierre's identity, contact details, product claims, or artwork.
7. Use a licensed Berkeley Mono webfont only if the project already provides one; otherwise keep the system mono fallback. Do not hotlink Pierre's font. A fallback is an approximation and needs a line-wrap check.
8. A block cursor may blink at 1s; disable it for reduced motion and hide it from assistive technology. Keep links usable by keyboard with a visible 2px focus outline and 5px offset, blue #005FCC in light mode and #B6DAFF in dark mode.

For a long-form article, use a 576px column, 600-weight body-sized headings, 20px paragraph margins, and a 24px 20px mobile inset at or below 600px. Keep this variation specific to article pages.

Deliver runnable source. Check 390px and 1280px widths, light and dark themes, horizontal overflow, keyboard focus, and reduced motion when browser tooling is available. Report checks actually performed and deviations from the design rules. If the brief is incomplete, state the assumptions; do not invent product facts.
