import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface PricingSerenityProps {
  className?: string
}

const plans = [
  {
    name: "Solo session",
    price: "$49",
    features: ["One 45-min session", "Care notes", "Flexible scheduling"]
  },
  {
    name: "Couples care",
    price: "$89",
    features: ["Joint session", "Guided exercises", "Progress reflections"]
  },
  {
    name: "Family support",
    price: "$229",
    features: ["Three-session plan", "Family mapping", "Priority booking"]
  }
]

/**
 * @block pricing-serenity
 * @title Pricing Serenity
 * @description A calm three-card pricing section for therapy services.
 * @category pricing
 * @variants serenity
 * @registryDependencies button,badge,card
 */
export function PricingSerenity({ className }: PricingSerenityProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Badge variant="secondary">Pricing plans</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground mt-4">
            Choose the level of care that fits this season.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className="rounded-2xl py-0">
              <CardHeader className="pt-6">
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>
                  Private care shaped around your schedule.
                </CardDescription>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground pb-1 text-sm">
                    /week
                  </span>
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="text-primary size-4" />
                    {feature}
                  </div>
                ))}
              </CardContent>
              <CardFooter className="pb-6">
                <Button className="w-full rounded-full">Start Today</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSerenity
