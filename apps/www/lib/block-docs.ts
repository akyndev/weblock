import { blocks, type Block } from "@/lib/blocks"

export type BlockCategory = {
  id: string
  label: string
  title: string
  description: string
  href: string
}

export const blockCategories: BlockCategory[] = [
  {
    id: "hero",
    label: "Hero",
    title: "Hero Sections",
    description:
      "Above-the-fold sections for product launches, docs homepages, and conversion-focused landing pages.",
    href: "/docs/blocks/hero"
  },
  {
    id: "pricing",
    label: "Pricing",
    title: "Pricing Tables",
    description:
      "Plan comparison sections with shadcn tokens, clear hierarchy, and upgrade-focused calls to action.",
    href: "/docs/blocks/pricing"
  },
  {
    id: "testimonials",
    label: "Testimonials",
    title: "Testimonials",
    description:
      "Social proof layouts for customer quotes, avatar stacks, and trust-building landing page sections.",
    href: "/docs/blocks/testimonials"
  },
  {
    id: "features",
    label: "Features",
    title: "Feature Grids",
    description:
      "Structured feature sections for explaining product value with bento grids, icon lists, and alternating rows.",
    href: "/docs/blocks/features"
  },
  {
    id: "cta",
    label: "CTAs",
    title: "CTAs",
    description:
      "Call-to-action sections for newsletters, product demos, waitlists, and high-intent conversion moments.",
    href: "/docs/blocks/cta"
  },
  {
    id: "nav",
    label: "Nav & Footer",
    title: "Navbars & Footers",
    description:
      "Site chrome blocks for navigation, footer link groups, and reusable page framing.",
    href: "/docs/blocks/nav"
  },
  {
    id: "faq",
    label: "FAQ",
    title: "FAQs",
    description:
      "Question-and-answer sections for reducing friction near pricing, signup, and documentation flows.",
    href: "/docs/blocks/faq"
  },
  {
    id: "stats",
    label: "Stats",
    title: "Stats & Metrics",
    description:
      "Metric sections for showcasing adoption, performance, outcomes, and product credibility.",
    href: "/docs/blocks/stats"
  },
  {
    id: "blog",
    label: "Blog",
    title: "Blog Layouts",
    description:
      "Editorial and content blocks for featured posts, article grids, and resource hubs.",
    href: "/docs/blocks/blog"
  }
]

export function getBlockCategory(categoryId: string) {
  return blockCategories.find((category) => category.id === categoryId)
}

export function getBlocksByCategory(categoryId: string): Block[] {
  return blocks.filter((block) => block.category === categoryId)
}

export function getBlockDocsHref(block: Block) {
  return `/docs/blocks/${block.name}`
}

export function getComponentName(block: Block) {
  return block.name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}
