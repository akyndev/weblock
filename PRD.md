# weblock PRD

weblock is a free, open-source UI section and block library for React and Next.js developers. It mirrors the design language, navigation density, docs structure, and block preview patterns of `ui.shadcn.com`, but ships full page sections instead of atomic primitives.

weblock should feel like all of the following at once:

- A free Tailwind UI alternative built on shadcn/ui.
- A shadcn-compatible block marketplace.
- A practical full-section layer inspired by Magic UI and Aceternity UI.
- A copy-paste-first source library for real SaaS, docs, product, portfolio, and marketing pages.

The repository should use the latest Next.js App Router version installed in this project, Tailwind CSS v4, TypeScript strict mode, Lucide React, next-themes, MDX docs, Shiki/Rehype Pretty Code syntax highlighting, pnpm workspaces, and Turborepo.

## Core Product

- Copy-paste first: developers own the code in their app.
- shadcn CLI compatible: blocks install via `npx shadcn add https://weblock.dev/r/[block]`.
- shadcn token native: use the exact shadcn CSS variable set.
- Dark mode ready through `next-themes`.
- RTL ready: block components use logical layout utilities such as `ps-`, `pe-`, `ms-`, `me-`, `start-`, and `end-`.
- Animation is allowed only when it improves a block. Static, utilitarian blocks remain static.
- When animation is needed, use `motion` (the successor to Framer Motion), not the old `framer-motion` package name.

## Design Inspiration & Animation Policy

weblock uses shadcn/ui as the foundation and may draw visual inspiration from Magic UI and Aceternity UI.

- shadcn/ui guides structure, docs, registry compatibility, tokens, primitives, and restraint.
- Magic UI may inspire polished dark landing pages, showcase/social-proof sections, subtle glow treatments, and animated components.
- Aceternity UI may inspire premium SaaS/AI landing sections, interactive cards, beams, grids, and high-impact hero treatments.
- The homepage should stay shadcn-like for now, with selective Magic UI and Aceternity flavor.
- The target audience is all shadcn users.
- Existing open-source Magic UI or Aceternity implementations may be used when they are good, license-compatible, and adapted into weblock' copy-paste/registry model.
- If Magic UI or Aceternity already provides the effect/helper a block needs, prefer that pattern. If not, create a focused local helper.
- Animated/effect blocks must clearly list npm dependencies such as `motion`, local helper files, and required shadcn primitives in registry metadata.

## V1 Scope

V1 includes 20 to 30 practical blocks across hero, pricing, testimonials, feature grids, CTAs, navbars, footers, FAQs, stats, and blog/content layouts.

Do not build accounts, paid tiers, an editor/playground, npm distribution, a Figma kit, or real GitHub star fetching.

## Site Structure

- `/`: shadcn-style landing page with badge, heading, subtext, actions, and live hero showcase.
- `/blocks`: shadcn-style block browser with category tabs, block preview, and coming-soon cards.
- `/blocks/[category]`: category-filter route.
- `/view/[block]`: fullscreen iframe target with zero chrome, variant controlled by `?variant=`.
- `/docs/[[...slug]]`: MDX docs with left sidebar, breadcrumb, main content, and right table of contents.

## Required Components

- `components/site/site-header.tsx`: compact sticky header with logo, Docs/Blocks links, search trigger, GitHub count, and theme toggle.
- `components/site/site-sidebar.tsx`: shadcn-style docs sidebar.
- `components/site/block-preview.tsx`: preview/code tabs, iframe preview, CLI command row, copy buttons, open-in-new-tab, refresh, variant tabs, and file tree.
- `components/site/code-block.tsx`: Shiki highlighting.
- `components/site/copy-button.tsx`
- `components/site/theme-toggle.tsx`
- `components/ui/*`: shadcn-style primitives used by the site and blocks.

## Block Rules

Each block lives at `apps/www/components/blocks/[category]/[block-name].tsx`, accepts only `className?: string`, exports named variants and a default export, avoids hardcoded colors, uses token classes, supports dark mode, and uses logical CSS utilities for layout spacing/positioning.

By default, blocks use shadcn primitives and Lucide icons only. Animated/effect blocks may add `motion`, Magic UI-style helpers, Aceternity-style helpers, and focused local utilities when the dependency is justified and represented in the registry.

Each block includes JSDoc metadata:

```ts
/**
 * @block hero-centered
 * @title Hero Centered
 * @description A centered hero section with headline, subtext, and CTA buttons.
 * @category hero
 * @variants centered,centered-with-badge,centered-with-image
 * @registryDependencies button,badge
 * @dependencies
 * @inspiration shadcn
 */
```

## Registry

`apps/www/lib/blocks.ts` is the typed source of truth. It should track shadcn registry dependencies, npm dependencies, block files, and design inspiration/source.

Registry entries must install everything a block needs, including:

- shadcn primitives via `registryDependencies`.
- npm packages via `dependencies`.
- helper/effect files via `files`.
- Magic UI or Aceternity-inspired helpers when a block uses them.

`scripts/build-registry.ts` generates `packages/registry/registry.json`:

```json
{
  "name": "weblock",
  "homepage": "https://weblock.dev",
  "items": []
}
```

## Verification

Before handoff, run:

```bash
pnpm build:registry
pnpm --filter www lint
pnpm --filter www build
```

## Current Implementation Snapshot

- Stack: Next.js 16.2.4 App Router, Tailwind CSS v4.2.4, TypeScript strict, shadcn-style primitives, pnpm, Turborepo, fumadocs, next-themes, Shiki/Rehype Pretty Code.
- Header: shadcn-like, with weblock logo + text, Docs/Blocks links, command-menu search, GitHub count, layout config, and theme toggle.
- Docs: left sidebar is fixed like shadcn. Docs are powered by fumadocs.
- Homepage: Magic UI-inspired section rhythm, but rewritten for weblock' mission. The Featured on YouTube section is commented out for now.
- Footer: minimal shadcn-style line: "Built by weblock. The source code is available on GitHub."
- Registry source of truth: `apps/www/lib/blocks.ts`.
- Registry generator: `scripts/build-registry.ts`.
- Generated registry: `packages/registry/registry.json`.
- Block preview UI: `apps/www/components/site/block-preview.tsx`.
- Fullscreen block renderer: `apps/www/app/view/[block]/page.tsx`.

Current blocks:

- Hero: `hero-centered`, `hero-split`, `hero-video`
- Pricing: `pricing-three-tier`, `pricing-toggle`
- Testimonials: `testimonials-grid`, `testimonials-stack`
- Features: `feature-bento`, `feature-alternating`
- CTA: `cta-newsletter`, `cta-banner`
- Nav/Footer: `navbar-minimal`, `footer-multicol`
- FAQ: `faq-two-column`, `faq-accordion`
- Stats: `stats-metrics`, `stats-counter`
- Blog: `blog-featured`, `blog-grid`

Notes:

- `pnpm.cmd build:registry` and `pnpm.cmd --filter www build` may need sandbox escalation because `tsx/esbuild` and Next can be blocked from spawning with `EPERM`.
- Build currently passes with existing Next metadata warnings only.
