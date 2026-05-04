import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface PricingToggleProps {
  className?: string
}

const plans = [
  {
    name: "Essential",
    price: "$12",
    description: "For founders building a focused launch page.",
    features: ["24 sections", "Lifetime updates", "Commercial projects"]
  },
  {
    name: "Complete",
    price: "$29",
    description: "For teams that need a broader section library.",
    features: ["All sections", "Templates", "Priority requests"],
    featured: true
  }
]

/**
 * @block pricing-toggle
 * @title Pricing Toggle
 * @description A two-tier pricing section with a monthly and annual billing control.
 * @category pricing
 * @variants toggle
 * @registryDependencies button,badge
 */
export function PricingToggle({ className }: PricingToggleProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Flexible pricing</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Choose the library size that fits your roadmap.
          </h2>
          <div className="bg-muted mx-auto mt-8 inline-grid h-9 grid-cols-2 items-center rounded-lg p-1 text-sm font-medium">
            <span className="bg-background rounded-md px-4 py-1 shadow-sm">
              Monthly
            </span>
            <span className="text-muted-foreground px-4 py-1">Annual</span>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "bg-card rounded-2xl border p-6 shadow-sm",
                plan.featured && "border-primary"
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.featured ? <Badge>Popular</Badge> : null}
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {plan.description}
              </p>
              <div className="mt-8 flex items-end gap-1">
                <span className="text-5xl font-bold tracking-tight">
                  {plan.price}
                </span>
                <span className="text-muted-foreground pb-1 text-sm">/mo</span>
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
                className="mt-8 w-full"
                variant={plan.featured ? "default" : "outline"}
              >
                Get started
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingToggle
