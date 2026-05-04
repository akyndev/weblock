import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Boxes, Code2, Palette } from "lucide-react"

interface FeatureAlternatingProps {
  className?: string
}

const rows = [
  {
    title: "Start with complete sections.",
    description:
      "Use production-ready layouts for heroes, pricing, CTAs, and content instead of rebuilding the same page structure.",
    icon: Boxes
  },
  {
    title: "Keep the code in your app.",
    description:
      "Every block is plain React and Tailwind, so your team can edit the markup, copy, and behavior without waiting on a package.",
    icon: Code2
  },
  {
    title: "Theme once, reskin everywhere.",
    description:
      "Blocks use shadcn tokens for backgrounds, borders, foreground text, and muted states.",
    icon: Palette
  }
]

/**
 * @block feature-alternating
 * @title Feature Alternating
 * @description An alternating feature section with icon panels and explanatory copy.
 * @category features
 * @variants alternating
 * @registryDependencies badge
 */
export function FeatureAlternating({ className }: FeatureAlternatingProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Badge variant="secondary">Workflow</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            A calmer way to assemble high-quality pages.
          </h2>
        </div>

        <div className="mt-12 grid gap-6">
          {rows.map((row, index) => {
            const Icon = row.icon

            return (
              <article
                key={row.title}
                className="grid gap-6 rounded-2xl border p-6 md:grid-cols-2 md:items-center"
              >
                <div className={cn(index % 2 === 1 && "md:order-2")}>
                  <div className="bg-muted flex size-12 items-center justify-center rounded-xl border">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold">{row.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-7">
                    {row.description}
                  </p>
                </div>
                <div className="bg-muted/40 rounded-xl border p-4">
                  <div className="grid gap-3">
                    <div className="bg-background h-10 rounded-lg border" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-background h-24 rounded-lg border" />
                      <div className="bg-background h-24 rounded-lg border" />
                      <div className="bg-background h-24 rounded-lg border" />
                    </div>
                    <div className="bg-background h-16 rounded-lg border" />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeatureAlternating
