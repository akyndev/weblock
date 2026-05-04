import BlogFeatured from "@/components/blocks/blog/blog-featured"
import BlogGrid from "@/components/blocks/blog/blog-grid"
import GallerySerenity from "@/components/blocks/blog/gallery-serenity"
import CtaBanner from "@/components/blocks/cta/cta-banner"
import CtaNewsletter from "@/components/blocks/cta/cta-newsletter"
import CtaSerenityFinal from "@/components/blocks/cta/cta-serenity-final"
import CtaSerenitySplit from "@/components/blocks/cta/cta-serenity-split"
import FaqAccordion from "@/components/blocks/faq/faq-accordion"
import FaqSerenity from "@/components/blocks/faq/faq-serenity"
import FaqTwoColumn from "@/components/blocks/faq/faq-two-column"
import FeatureAlternating from "@/components/blocks/features/feature-alternating"
import FeatureBento from "@/components/blocks/features/feature-bento"
import FeatureSerenityBest from "@/components/blocks/features/feature-serenity-best"
import FeatureSerenityCards from "@/components/blocks/features/feature-serenity-cards"
import ServicesSerenity from "@/components/blocks/features/services-serenity"
import {
  HeroCentered,
  HeroCenteredWithBadge,
  HeroCenteredWithImage
} from "@/components/blocks/hero/hero-centered"
import HeroFintech from "@/components/blocks/hero/hero-fintech"
import HeroSerenity from "@/components/blocks/hero/hero-serenity"
import HeroSplit from "@/components/blocks/hero/hero-split"
import HeroVideo from "@/components/blocks/hero/hero-video"
import FooterSerenity from "@/components/blocks/nav/footer-serenity"
import FooterMulticol from "@/components/blocks/nav/footer-multicol"
import NavbarFintech from "@/components/blocks/nav/navbar-fintech"
import NavbarMinimal from "@/components/blocks/nav/navbar-minimal"
import NavbarSerenity from "@/components/blocks/nav/navbar-serenity"
import PricingSerenity from "@/components/blocks/pricing/pricing-serenity"
import PricingThreeTier from "@/components/blocks/pricing/pricing-three-tier"
import PricingToggle from "@/components/blocks/pricing/pricing-toggle"
import LogoCloudTrusted from "@/components/blocks/stats/logo-cloud-trusted"
import StatsSerenityServices from "@/components/blocks/stats/stats-serenity-services"
import StatsCounter from "@/components/blocks/stats/stats-counter"
import StatsMetrics from "@/components/blocks/stats/stats-metrics"
import TestimonialsGrid from "@/components/blocks/testimonials/testimonials-grid"
import TestimonialsSerenityNotes from "@/components/blocks/testimonials/testimonials-serenity-notes"
import TestimonialsStack from "@/components/blocks/testimonials/testimonials-stack"
import { getBlock } from "@/lib/blocks"
import { notFound } from "next/navigation"
import type { ComponentType } from "react"

type ViewPageProps = {
  params: Promise<{ block: string }>
  searchParams: Promise<{ variant?: string }>
}

type BlockComponent = ComponentType<{ className?: string }>

const blockComponents: Record<string, Record<string, BlockComponent>> = {
  "hero-centered": {
    centered: HeroCentered,
    "centered-with-badge": HeroCenteredWithBadge,
    "centered-with-image": HeroCenteredWithImage
  },
  "hero-split": {
    split: HeroSplit
  },
  "hero-video": {
    video: HeroVideo
  },
  "hero-fintech": {
    fintech: HeroFintech
  },
  "hero-serenity": {
    serenity: HeroSerenity
  },
  "pricing-three-tier": {
    "three-tier": PricingThreeTier
  },
  "pricing-toggle": {
    toggle: PricingToggle
  },
  "pricing-serenity": {
    serenity: PricingSerenity
  },
  "testimonials-grid": {
    grid: TestimonialsGrid
  },
  "testimonials-stack": {
    stack: TestimonialsStack
  },
  "testimonials-serenity-notes": {
    notes: TestimonialsSerenityNotes
  },
  "feature-bento": {
    bento: FeatureBento
  },
  "feature-alternating": {
    alternating: FeatureAlternating
  },
  "feature-serenity-cards": {
    "serenity-cards": FeatureSerenityCards
  },
  "services-serenity": {
    "service-list": ServicesSerenity
  },
  "feature-serenity-best": {
    best: FeatureSerenityBest
  },
  "cta-newsletter": {
    newsletter: CtaNewsletter
  },
  "cta-banner": {
    banner: CtaBanner
  },
  "cta-serenity-split": {
    split: CtaSerenitySplit
  },
  "cta-serenity-final": {
    final: CtaSerenityFinal
  },
  "navbar-minimal": {
    minimal: NavbarMinimal
  },
  "navbar-fintech": {
    fintech: NavbarFintech
  },
  "navbar-serenity": {
    serenity: NavbarSerenity
  },
  "footer-multicol": {
    multicol: FooterMulticol
  },
  "footer-serenity": {
    serenity: FooterSerenity
  },
  "faq-two-column": {
    "two-column": FaqTwoColumn
  },
  "faq-accordion": {
    accordion: FaqAccordion
  },
  "faq-serenity": {
    serenity: FaqSerenity
  },
  "stats-metrics": {
    "icon-stats": StatsMetrics
  },
  "stats-counter": {
    counters: StatsCounter
  },
  "logo-cloud-trusted": {
    trusted: LogoCloudTrusted
  },
  "stats-serenity-services": {
    "service-stats": StatsSerenityServices
  },
  "blog-featured": {
    featured: BlogFeatured
  },
  "blog-grid": {
    grid: BlogGrid
  },
  "gallery-serenity": {
    gallery: GallerySerenity
  }
}

export default async function ViewPage({
  params,
  searchParams
}: ViewPageProps) {
  const { block: blockName } = await params
  const { variant = "centered" } = await searchParams
  const block = getBlock(blockName)

  if (!block) {
    notFound()
  }

  const variantMap = blockComponents[block.name]
  const Component =
    variantMap?.[variant] ?? variantMap?.[block.variants[0].name]

  if (!Component) {
    notFound()
  }

  return (
    <main className="bg-background text-foreground flex min-h-svh w-full items-center justify-center">
      <Component className="min-h-svh" />
    </main>
  )
}
