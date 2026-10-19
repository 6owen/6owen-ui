# shadcn/ui sources

The TypeScript components in this directory were obtained from the official `@shadcn` registry with `npx shadcn@4.22.1 view`. They use the Radix source variants and are covered by the included shadcn MIT license.

Local adaptations:

- Relative imports use the library's shared `components/lib/utils.ts` `cn` helper.
- Select, Dialog, Dropdown Menu and Tooltip portals use the owning theme's optional overlay container. Their Radix focus, keyboard, dismissal and positioning behavior stays intact.
- ScrollArea exposes `viewportClassName` and applies the official `scroll-fade` utility to its viewport.
- Sonner accepts the template's resolved theme instead of requiring `next-themes`; each workspace has its own Toaster ID.
- The destructive button uses the existing semantic foreground token. Dialog close text is localized.

`shadcn/tailwind.css` supplies scroll-fade and shared utilities. `tw-animate-css` supplies overlay animation utilities. VS Code color roles are mapped to shadcn variables by `tonal-workspace-template.css`.

Official references:

- https://ui.shadcn.com/docs/components/radix
- https://ui.shadcn.com/docs/utils/scroll-fade
- https://ui.shadcn.com/docs/components/radix/sonner
