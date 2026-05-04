<div align="center">
  <br />
  <img src="public/favicon.svg" alt="weblock Logo" width="64" />
  <br />
  <br />

  <h1>weblock</h1>

  <p>
    Beautiful, production-ready sections and blocks built on shadcn/ui.<br />
    Copy, paste, and make them yours.
  </p>

  <p>
    <a href="https://weblock.dev">Website</a>
    ·
    <a href="https://weblock.dev/docs/introduction">Documentation</a>
    ·
    <a href="https://weblock.dev/blocks">Browse Blocks</a>
    ·
    <a href="https://github.com/yourusername/weblock/issues">Report a Bug</a>
  </p>

  <br />

  <img src="https://img.shields.io/github/stars/yourusername/weblock?style=flat&colorA=09090b&colorB=09090b" alt="GitHub stars" />
  <img src="https://img.shields.io/github/license/yourusername/weblock?style=flat&colorA=09090b&colorB=09090b" alt="License" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-compatible-09090b?style=flat&colorA=09090b&colorB=09090b" alt="shadcn/ui compatible" />
  <img src="https://img.shields.io/badge/PRs-welcome-09090b?style=flat&colorA=09090b&colorB=09090b" alt="PRs welcome" />

  <br />
  <br />

</div>

---

## What is weblock?

weblock is a free, open-source collection of **page sections and blocks** for React and Next.js developers. Unlike component libraries that give you atoms (buttons, inputs, cards), weblock gives you complete, production-ready **page sections** — heroes, pricing tables, testimonials, feature grids, navbars, footers, and more.

Every block is:

- **Copy-paste ready** — install via the shadcn CLI or copy the source directly
- **Built on shadcn/ui** — uses primitives you already have in your project
- **Theme-aware** — adapts to your brand via a single CSS variable layer
- **Dark mode ready** — every block works in light and dark mode out of the box
- **RTL support** — all layouts use logical CSS properties
- **Lightweight** — light micro-interactions only, no heavy animation libraries

---

## Blocks

| Category          | Count      | Status         |
| ----------------- | ---------- | -------------- |
| Hero Sections     | 3 variants | ✅ Available   |
| Pricing Tables    | 3 variants | 🚧 Coming soon |
| Testimonials      | 3 variants | 🚧 Coming soon |
| Feature Grids     | 3 variants | 🚧 Coming soon |
| CTAs              | 3 variants | 🚧 Coming soon |
| Navbars & Footers | 4 variants | 🚧 Coming soon |
| FAQs              | 2 variants | 🚧 Coming soon |
| Stats & Metrics   | 2 variants | 🚧 Coming soon |
| Blog Layouts      | 2 variants | 🚧 Coming soon |

Browse all available blocks at [weblock.dev/blocks](https://weblock.dev/blocks).

---

## Getting Started

### Prerequisites

You need a Next.js project with shadcn/ui initialized. If you haven't done this yet:

```bash
npx create-next-app@latest my-app --typescript --tailwind
cd my-app
npx shadcn init
```

### Install a block via CLI

```bash
npx shadcn add https://weblock.dev/r/hero-centered
```

### Or copy and paste manually

1. Browse to any block at [weblock.dev/blocks](https://weblock.dev/blocks)
2. Click the **Code** tab
3. Copy the source into your `components/blocks/` directory

### Add the weblock token layer

Paste this into your `globals.css` below your shadcn tokens. This is what lets every block adapt to your brand from a single place:

```css
/* weblock design tokens — customize these to match your brand */
:root {
  --wb-font-display: var(--font-sans);
  --wb-font-body: var(--font-sans);

  --wb-accent: var(--primary);
  --wb-accent-fg: var(--primary-foreground);

  --wb-surface-1: var(--background);
  --wb-surface-2: var(--muted);
  --wb-surface-3: var(--card);

  --wb-text-primary: var(--foreground);
  --wb-text-muted: var(--muted-foreground);

  --wb-radius: var(--radius);
  --wb-border: var(--border);
  --wb-section-py: 6rem;
}
```

By default everything maps to your existing shadcn tokens — zero visual change. Override any token to restyle every block at once:

```css
:root {
  --wb-accent: #6366f1;
  --wb-font-display: "Cal Sans", sans-serif;
  --wb-surface-1: #0f0a1e;
  --wb-section-py: 8rem;
}
```

### Use a block in your page

```tsx
import { HeroCentered } from "@/components/blocks/hero/hero-centered"

export default function Page() {
  return (
    <main>
      <HeroCentered />
    </main>
  )
}
```

---

## Theming

### How it works

All weblock blocks use `--wb-*` CSS variables instead of hardcoded values. This means:

1. **You define your brand once** in `globals.css`
2. **Every block you install automatically inherits it** — no manual edits per block
3. **shadcn themes work out of the box** — `--wb-*` defaults point to shadcn tokens

### Overriding a single block

If you want one block to look different from the rest, use the `data-block` attribute:

```css
[data-block="hero-centered"] {
  --wb-surface-1: #000000;
  --wb-text-primary: #ffffff;
}
```

### Dark mode

Dark mode is handled automatically via Tailwind's `dark:` variant and `next-themes`. No extra work required.

### RTL support

All blocks use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`). Enable RTL by adding `dir="rtl"` to your root layout:

```tsx
<html lang="ar" dir="rtl">
```

---

## Block Variants

Some blocks ship with multiple named variants in a single file:

```tsx
import {
  HeroCentered, // default — headline, subtext, two buttons
  HeroCenteredWithBadge, // adds an announcement badge above the heading
  HeroCenteredWithImage // adds a product mockup below the buttons
} from "@/components/blocks/hero/hero-centered"
```

All variants are exported from one file. Pick the one you need.

---

## Project Structure

```
weblock/
├── apps/
│   └── www/                        # Docs & preview site (Next.js)
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx             # Landing page
│       │   ├── blocks/              # Block browser
│       │   ├── docs/                # MDX docs pages
│       │   └── view/[block]/        # Fullscreen block preview
│       ├── components/
│       │   ├── blocks/              # All weblock section components
│       │   │   ├── hero/
│       │   │   ├── pricing/
│       │   │   └── ...
│       │   └── site/                # Docs site chrome
│       ├── content/docs/            # MDX documentation files
│       └── styles/globals.css
└── packages/
    └── registry/
        └── registry.json            # shadcn-compatible block registry
```

---

## Contributing

weblock is open source and contributions are welcome. Whether it's a new block, a variant, a bug fix, or a docs improvement — all PRs are appreciated.

### Running locally

```bash
# Clone the repo
git clone https://github.com/yourusername/weblock.git
cd weblock

# Install dependencies
pnpm install

# Start the docs site
pnpm dev
```

The docs site will be available at `http://localhost:3000`.

### Adding a new block

1. Create your component in `apps/www/components/blocks/[category]/[block-name].tsx`
2. Add the JSDoc metadata at the top of the file:

```tsx
/**
 * @block my-new-block
 * @title My New Block
 * @description A short description of the block.
 * @category hero
 * @variants default,with-badge
 * @registryDependencies button,badge
 */
```

3. Add the block entry to `apps/www/lib/blocks.ts`
4. Write the MDX docs in `apps/www/content/docs/blocks/my-new-block.mdx`
5. Run `pnpm build:registry` to regenerate `registry.json`
6. Open a PR

### Block rules

- Use `--wb-*` CSS variables for all colors, fonts, spacing — never hardcode values
- Use logical CSS properties for RTL support (`ms-` not `ml-`, `ps-` not `pl-`)
- Accept `className?: string` as the only prop
- Export both a named export and a default export
- No external data fetching inside blocks
- No Framer Motion — light CSS micro-interactions only
- Dark mode via `dark:` Tailwind variants

---

## Tech Stack

|                 |                         |
| --------------- | ----------------------- |
| Framework       | Next.js 15 (App Router) |
| UI Primitives   | shadcn/ui               |
| Styling         | Tailwind CSS v4         |
| Language        | TypeScript              |
| Icons           | Lucide React            |
| Theming         | next-themes             |
| Docs            | next-mdx-remote         |
| Monorepo        | Turborepo               |
| Package manager | pnpm                    |

---

## FAQ

**Do I need shadcn/ui installed?**
Yes. weblock blocks use shadcn/ui primitives (Button, Badge, etc.). Run `npx shadcn init` before adding any blocks.

**Does it work with my existing shadcn theme?**
Yes. All `--wb-*` tokens default to your existing shadcn tokens, so your theme is respected automatically.

**Can I use weblock with Vite or Remix?**
The blocks themselves are just React components — they'll work anywhere React runs. The shadcn CLI install method requires Next.js, but copy-paste works everywhere.

**Is it really free?**
Yes. MIT licensed. Free forever. No paid tier, no watermarks, no attribution required.

**Can I use these blocks in client projects?**
Yes. The MIT license allows commercial use without restriction.

**How is this different from shadcn/ui blocks?**
shadcn/ui ships atomic components and some basic block examples. weblock is entirely focused on full page sections with multiple design variants, a unified token system, and template-level theming.

---

## License

MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">
  <br />
  <p>
    Built with ❤️ and <a href="https://ui.shadcn.com">shadcn/ui</a>
  </p>
  <p>
    <a href="https://weblock.dev">weblock.dev</a>
  </p>
</div>
