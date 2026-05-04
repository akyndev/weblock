import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface PricingThreeTierProps {
  className?: string
}

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "For side projects and experiments.",
    features: ["8 sections", "Community updates", "Copy-paste source"],
    cta: "Start free"
  },
  {
    name: "Studio",
    price: "$19",
    description: "For teams shipping polished pages.",
    features: [
      "Unlimited sections",
      "Template packs",
      "Priority block requests",
      "Commercial use"
    ],
    cta: "Upgrade",
    featured: true
  },
  {
    name: "Scale",
    price: "$49",
    description: "For agencies and product teams.",
    features: ["Everything in Studio", "Design reviews", "Private roadmap"],
    cta: "Contact sales"
  }
]

/**
 * @block pricing-three-tier
 * @title Pricing Three Tier
 * @description A refined three-tier pricing section with a featured plan.
 * @category pricing
 * @variants three-tier
 * @registryDependencies button,badge
 */
export function PricingThreeTier({ className }: PricingThreeTierProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Simple pricing</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Pick the plan that matches your shipping pace.
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Start free, upgrade when your project needs more blocks, patterns,
            and team support.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "bg-card relative flex min-h-128 flex-col rounded-xl border p-6 shadow-sm",
                plan.featured && "border-primary shadow-xl"
              )}
            >
              {plan.featured ? (
                <Badge className="absolute end-4 top-4">Popular</Badge>
              ) : null}
              <div>
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="text-muted-foreground mt-2 min-h-12 text-sm">
                  {plan.description}
                </p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-5xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground pb-1 text-sm">
                    /mo
                  </span>
                </div>
              </div>

              <div className="mt-8 grid gap-3 text-sm">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <span className="bg-secondary text-secondary-foreground flex size-5 items-center justify-center rounded-full">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {feature}
                  </div>
                ))}
              </div>

              <Button
                className="mt-auto"
                variant={plan.featured ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingThreeTier
