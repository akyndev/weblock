import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Brain, Heart, Sparkles } from "lucide-react"

interface FeatureSerenityBestProps {
  className?: string
}

const cards = [
  {
    title: "You feel heard",
    text: "Sessions begin with careful listening, not rushed advice.",
    icon: Heart
  },
  {
    title: "Evidence-led care",
    text: "Practical tools grounded in modern therapeutic practice.",
    icon: Brain
  },
  {
    title: "Gentle momentum",
    text: "Small steps designed to fit your actual week.",
    icon: Sparkles
  }
]

/**
 * @block feature-serenity-best
 * @title Feature Serenity Best
 * @description A centered value proposition section with three soft benefit cards.
 * @category features
 * @variants best
 * @registryDependencies badge,card
 */
export function FeatureSerenityBest({ className }: FeatureSerenityBestProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl text-center">
        <Badge variant="outline">What makes us best</Badge>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
          What Makes Us Best
        </h2>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon

            return (
              <Card key={card.title} className="rounded-2xl text-start">
                <CardHeader>
                  <Icon className="text-primary size-5" aria-hidden="true" />
                  <CardTitle className="mt-4">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-6">
                    {card.text}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-xl leading-8 text-balance">
          At Serenity Minds, the approach is more than professional care, it is
          deeply personal. Our core values shape every session.
        </p>
      </div>
    </section>
  )
}

export default FeatureSerenityBest
