export type BlockVariant = {
  name: string
  label: string
}

export type Block = {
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

export const blocks: Block[] = [
  {
    name: "hero-centered",
    title: "Hero Centered",
    description:
      "A centered hero section with headline, subtext, and CTA buttons.",
    category: "hero",
    variants: [
      { name: "centered", label: "Default" },
      { name: "centered-with-badge", label: "With Badge" },
      { name: "centered-with-image", label: "With Image" }
    ],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/hero/hero-centered.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "hero-split",
    title: "Hero Split",
    description:
      "A split hero section with product copy, CTA buttons, and a dashboard preview.",
    category: "hero",
    variants: [{ name: "split", label: "Split" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/hero/hero-split.tsx"],
    inspiration: "weblock"
  },
  {
    name: "hero-video",
    title: "Hero Video",
    description:
      "A centered hero section with CTA buttons and a video-style product preview.",
    category: "hero",
    variants: [{ name: "video", label: "Video" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/hero/hero-video.tsx"],
    inspiration: "magicui"
  },
  {
    name: "hero-fintech",
    title: "Hero Fintech",
    description:
      "A centered fintech hero with floating payment visuals and a strong call-to-action.",
    category: "hero",
    variants: [{ name: "fintech", label: "Fintech" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/hero/hero-fintech.tsx"],
    inspiration: "weblock"
  },
  {
    name: "hero-serenity",
    title: "Hero Serenity",
    description:
      "A soft therapy hero with layered profile cards and booking actions.",
    category: "hero",
    variants: [{ name: "serenity", label: "Serenity" }],
    registryDependencies: ["button", "badge", "avatar", "card"],
    dependencies: [],
    files: ["components/blocks/hero/hero-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "pricing-three-tier",
    title: "Pricing Three Tier",
    description: "A refined three-tier pricing section with a featured plan.",
    category: "pricing",
    variants: [{ name: "three-tier", label: "Three Tier" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/pricing/pricing-three-tier.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "pricing-toggle",
    title: "Pricing Toggle",
    description:
      "A two-tier pricing section with a monthly and annual billing control.",
    category: "pricing",
    variants: [{ name: "toggle", label: "Toggle" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/pricing/pricing-toggle.tsx"],
    inspiration: "weblock"
  },
  {
    name: "pricing-serenity",
    title: "Pricing Serenity",
    description: "A calm three-card pricing section for therapy services.",
    category: "pricing",
    variants: [{ name: "serenity", label: "Serenity" }],
    registryDependencies: ["button", "badge", "card"],
    dependencies: [],
    files: ["components/blocks/pricing/pricing-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "testimonials-grid",
    title: "Testimonials Grid",
    description:
      "A balanced testimonial section with quote cards and avatar initials.",
    category: "testimonials",
    variants: [{ name: "grid", label: "Grid" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/testimonials/testimonials-grid.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "testimonials-stack",
    title: "Testimonials Stack",
    description: "A stacked social proof section with overlapping quote cards.",
    category: "testimonials",
    variants: [{ name: "stack", label: "Stack" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/testimonials/testimonials-stack.tsx"],
    inspiration: "aceternity"
  },
  {
    name: "testimonials-serenity-notes",
    title: "Testimonials Serenity Notes",
    description:
      "A soft handwritten-note testimonial row for wellness landing pages.",
    category: "testimonials",
    variants: [{ name: "notes", label: "Notes" }],
    registryDependencies: ["avatar", "card"],
    dependencies: [],
    files: ["components/blocks/testimonials/testimonials-serenity-notes.tsx"],
    inspiration: "weblock"
  },
  {
    name: "feature-bento",
    title: "Feature Bento",
    description:
      "A bento-style feature grid for product and docs landing pages.",
    category: "features",
    variants: [{ name: "bento", label: "Bento" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/features/feature-bento.tsx"],
    inspiration: "magicui"
  },
  {
    name: "feature-alternating",
    title: "Feature Alternating",
    description:
      "An alternating feature section with icon panels and explanatory copy.",
    category: "features",
    variants: [{ name: "alternating", label: "Alternating" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/features/feature-alternating.tsx"],
    inspiration: "weblock"
  },
  {
    name: "feature-serenity-cards",
    title: "Feature Serenity Cards",
    description:
      "A warm wellness feature grid with editorial cards and therapy highlights.",
    category: "features",
    variants: [{ name: "serenity-cards", label: "Serenity Cards" }],
    registryDependencies: ["badge", "card"],
    dependencies: [],
    files: ["components/blocks/features/feature-serenity-cards.tsx"],
    inspiration: "weblock"
  },
  {
    name: "services-serenity",
    title: "Services Serenity",
    description: "A calm service list for therapy and wellness landing pages.",
    category: "features",
    variants: [{ name: "service-list", label: "Service List" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/features/services-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "feature-serenity-best",
    title: "Feature Serenity Best",
    description:
      "A centered value proposition section with three soft benefit cards.",
    category: "features",
    variants: [{ name: "best", label: "Best" }],
    registryDependencies: ["badge", "card"],
    dependencies: [],
    files: ["components/blocks/features/feature-serenity-best.tsx"],
    inspiration: "weblock"
  },
  {
    name: "cta-newsletter",
    title: "CTA Newsletter",
    description:
      "A conversion-focused newsletter CTA with an email form and trust copy.",
    category: "cta",
    variants: [{ name: "newsletter", label: "Newsletter" }],
    registryDependencies: ["button", "badge", "input"],
    dependencies: [],
    files: ["components/blocks/cta/cta-newsletter.tsx"],
    inspiration: "weblock"
  },
  {
    name: "cta-banner",
    title: "CTA Banner",
    description:
      "A full-width call-to-action banner with concise copy and actions.",
    category: "cta",
    variants: [{ name: "banner", label: "Banner" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/cta/cta-banner.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "cta-serenity-split",
    title: "CTA Serenity Split",
    description:
      "A split wellness CTA with a therapy room visual and reassurance points.",
    category: "cta",
    variants: [{ name: "split", label: "Split" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/cta/cta-serenity-split.tsx"],
    inspiration: "weblock"
  },
  {
    name: "cta-serenity-final",
    title: "CTA Serenity Final",
    description: "A textured final call-to-action for wellness landing pages.",
    category: "cta",
    variants: [{ name: "final", label: "Final" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/cta/cta-serenity-final.tsx"],
    inspiration: "weblock"
  },
  {
    name: "navbar-minimal",
    title: "Navbar Minimal",
    description:
      "A minimal sticky navbar with centered links and a call-to-action button.",
    category: "nav",
    variants: [{ name: "minimal", label: "Minimal" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/nav/navbar-minimal.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "navbar-fintech",
    title: "Navbar Fintech",
    description:
      "A rounded fintech navbar with centered links and a pill call-to-action.",
    category: "nav",
    variants: [{ name: "fintech", label: "Fintech" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/nav/navbar-fintech.tsx"],
    inspiration: "weblock"
  },
  {
    name: "navbar-serenity",
    title: "Navbar Serenity",
    description:
      "A calm wellness navbar with light links and a compact booking button.",
    category: "nav",
    variants: [{ name: "serenity", label: "Serenity" }],
    registryDependencies: ["button"],
    dependencies: [],
    files: ["components/blocks/nav/navbar-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "footer-multicol",
    title: "Footer Multi Column",
    description:
      "A multi-column footer with brand copy and grouped navigation links.",
    category: "nav",
    variants: [{ name: "multicol", label: "Multi Column" }],
    registryDependencies: [],
    dependencies: [],
    files: ["components/blocks/nav/footer-multicol.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "footer-serenity",
    title: "Footer Serenity",
    description:
      "A calm multi-column footer for therapy and wellness websites.",
    category: "nav",
    variants: [{ name: "serenity", label: "Serenity" }],
    registryDependencies: [],
    dependencies: [],
    files: ["components/blocks/nav/footer-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "faq-two-column",
    title: "FAQ Two Column",
    description: "A clean two-column FAQ section for docs and marketing pages.",
    category: "faq",
    variants: [{ name: "two-column", label: "Two Column" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/faq/faq-two-column.tsx"],
    inspiration: "weblock"
  },
  {
    name: "faq-accordion",
    title: "FAQ Accordion",
    description:
      "A compact accordion FAQ section using native disclosure elements.",
    category: "faq",
    variants: [{ name: "accordion", label: "Accordion" }],
    registryDependencies: ["badge", "accordion"],
    dependencies: [],
    files: ["components/blocks/faq/faq-accordion.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "faq-serenity",
    title: "FAQ Serenity",
    description: "A two-column wellness FAQ with calm accordion rows.",
    category: "faq",
    variants: [{ name: "serenity", label: "Serenity" }],
    registryDependencies: ["accordion"],
    dependencies: [],
    files: ["components/blocks/faq/faq-serenity.tsx"],
    inspiration: "weblock"
  },
  {
    name: "stats-metrics",
    title: "Stats Metrics",
    description: "A concise metrics section with icon-backed stat cards.",
    category: "stats",
    variants: [{ name: "icon-stats", label: "Icon Stats" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/stats/stats-metrics.tsx"],
    inspiration: "weblock"
  },
  {
    name: "stats-counter",
    title: "Stats Counter",
    description:
      "A simple metrics section with large counters and supporting labels.",
    category: "stats",
    variants: [{ name: "counters", label: "Counters" }],
    registryDependencies: ["badge"],
    dependencies: [],
    files: ["components/blocks/stats/stats-counter.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "logo-cloud-trusted",
    title: "Logo Cloud Trusted",
    description:
      "A subtle trusted-by logo strip for landing page social proof.",
    category: "stats",
    variants: [{ name: "trusted", label: "Trusted" }],
    registryDependencies: [],
    dependencies: [],
    files: ["components/blocks/stats/logo-cloud-trusted.tsx"],
    inspiration: "weblock"
  },
  {
    name: "stats-serenity-services",
    title: "Stats Serenity Services",
    description:
      "A rounded services and metrics panel for therapy landing pages.",
    category: "stats",
    variants: [{ name: "service-stats", label: "Service Stats" }],
    registryDependencies: [],
    dependencies: [],
    files: ["components/blocks/stats/stats-serenity-services.tsx"],
    inspiration: "weblock"
  },
  {
    name: "blog-featured",
    title: "Blog Featured",
    description: "A featured article section with supporting post links.",
    category: "blog",
    variants: [{ name: "featured", label: "Featured" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/blog/blog-featured.tsx"],
    inspiration: "weblock"
  },
  {
    name: "blog-grid",
    title: "Blog Grid",
    description:
      "A three-card article grid for product blogs and resource libraries.",
    category: "blog",
    variants: [{ name: "grid", label: "Grid" }],
    registryDependencies: ["button", "badge"],
    dependencies: [],
    files: ["components/blocks/blog/blog-grid.tsx"],
    inspiration: "shadcn"
  },
  {
    name: "gallery-serenity",
    title: "Gallery Serenity",
    description:
      "A therapy studio gallery grid using theme-aware visual placeholders.",
    category: "blog",
    variants: [{ name: "gallery", label: "Gallery" }],
    registryDependencies: [],
    dependencies: [],
    files: ["components/blocks/blog/gallery-serenity.tsx"],
    inspiration: "weblock"
  }
]

export const categories = [
  { id: "all", label: "All", href: "/blocks" },
  { id: "hero", label: "Hero", href: "/blocks/hero" },
  { id: "pricing", label: "Pricing", href: "/blocks/pricing" },
  { id: "testimonials", label: "Testimonials", href: "/blocks/testimonials" },
  { id: "features", label: "Features", href: "/blocks/features" },
  { id: "cta", label: "CTAs", href: "/blocks/cta" },
  { id: "nav", label: "Nav & Footer", href: "/blocks/nav" },
  { id: "faq", label: "FAQ", href: "/blocks/faq" },
  { id: "stats", label: "Stats", href: "/blocks/stats" },
  { id: "blog", label: "Blog", href: "/blocks/blog" }
] as const

export function getBlock(name: string) {
  return blocks.find((block) => block.name === name)
}
