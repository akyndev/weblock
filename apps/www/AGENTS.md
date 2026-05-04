<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This project uses the latest Next.js version installed in the repo. APIs, conventions, and file structure may differ from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before changing framework-sensitive code, and heed deprecation notices.

<!-- END:nextjs-agent-rules -->

Read the repo-level `PRD.md` before making product or architecture changes. It is the source of truth for weblock.

## weblock Product Direction

weblock is a free Tailwind UI alternative, a shadcn-compatible block marketplace, and a practical full-section layer inspired by Magic UI and Aceternity UI. The target audience is all shadcn users.

Design from a hybrid foundation:

- Use shadcn/ui for structure, tokens, docs, registry compatibility, and restraint.
- Use Magic UI and Aceternity UI as inspiration for selected polished, premium, animated/effect sections.
- Keep the homepage shadcn-like for now with selective Magic UI/Aceternity flavor.

Animation is allowed only for blocks that benefit from it. Use `motion` when animation is needed. Prefer existing open-source Magic UI or Aceternity implementations when they are good and license-compatible, but adapt them into weblock' copy-paste and registry model.

Every block must remain shadcn CLI compatible. Registry metadata should include all required shadcn primitives, npm packages, and helper files so `npx shadcn add https://weblock.dev/r/[block]` installs what the block needs.

## Current Project State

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

Current block metadata shape:

```ts
type Block = {
  name: string
  title: string
  description: string
  category: string
  variants: BlockVariant[]
  registryDependencies: string[]
  dependencies: string[]
  files: string[]
  inspiration?: "shadcn" | "magicui" | "aceternity" | "weblock"
}
```

Current blocks: `hero-centered`, `hero-split`, `hero-video`, `pricing-three-tier`, `pricing-toggle`, `testimonials-grid`, `testimonials-stack`, `feature-bento`, `feature-alternating`, `cta-newsletter`, `cta-banner`, `navbar-minimal`, `footer-multicol`, `faq-two-column`, `faq-accordion`, `stats-metrics`, `stats-counter`, `blog-featured`, and `blog-grid`.

Verification commands:

```bash
pnpm.cmd format
pnpm.cmd lint:tailwind
pnpm.cmd --filter www typecheck
pnpm.cmd --filter www lint
pnpm.cmd build:registry
pnpm.cmd --filter www build
```

Notes:

- `pnpm.cmd build:registry` and `pnpm.cmd --filter www build` may need sandbox escalation because `tsx/esbuild` and Next can be blocked from spawning with `EPERM`.
- Build currently passes with existing Next metadata warnings only.
