import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Code2, Layers3, Palette, WandSparkles } from "lucide-react"

interface FeatureBentoProps {
  className?: string
}

const features = [
  {
    title: "Copy-paste ownership",
    description:
      "Every section lands in your codebase, ready to edit, theme, and ship.",
    icon: Code2,
    className: "md:col-span-2"
  },
  {
    title: "Theme native",
    description: "Built on shadcn tokens so your brand system carries through.",
    icon: Palette
  },
  {
    title: "Composable sections",
    description: "Mix heroes, pricing, CTAs, and content layouts with ease.",
    icon: Layers3
  },
  {
    title: "Production polish",
    description:
      "Responsive layouts, dark mode, and quiet interactions baked in.",
    icon: WandSparkles,
    className: "md:col-span-2"
  }
]

/**
 * @block feature-bento
 * @title Feature Bento
 * @description A bento-style feature grid for product and docs landing pages.
 * @category features
 * @variants bento
 * @registryDependencies badge
 */
export function FeatureBento({ className }: FeatureBentoProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Why weblock</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Designed for teams who want beautiful defaults and real control.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className={cn(
                  "group bg-card relative min-h-72 overflow-hidden rounded-xl border p-6 shadow-sm",
                  feature.className
                )}
              >
                <div className="from-muted/80 absolute inset-x-0 top-0 h-24 bg-linear-to-b to-transparent" />
                <div className="relative">
                  <div className="bg-background flex size-10 items-center justify-center rounded-lg border shadow-sm">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 max-w-md text-sm leading-6">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute end-6 bottom-6 grid size-28 grid-cols-3 gap-1 opacity-40 transition-opacity group-hover:opacity-70">
                  {Array.from({ length: 9 }).map((_, index) => (
                    <span
                      key={index}
                      className="bg-muted rounded-md"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeatureBento
