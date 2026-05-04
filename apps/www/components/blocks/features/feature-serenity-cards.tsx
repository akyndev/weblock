import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { MessageCircle, Quote, Waves } from "lucide-react"

interface FeatureSerenityCardsProps {
  className?: string
}

/**
 * @block feature-serenity-cards
 * @title Feature Serenity Cards
 * @description A warm wellness feature grid with editorial cards and therapy highlights.
 * @category features
 * @variants serenity-cards
 * @registryDependencies badge,card
 */
export function FeatureSerenityCards({ className }: FeatureSerenityCardsProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Gentle support</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Space to Talk.
          </h2>
          <p className="text-muted-foreground mt-4">
            Thoughtful therapy experiences for reflection, growth, and emotional
            clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Card className="overflow-hidden rounded-2xl p-0">
            <CardContent className="p-4">
              <div className="bg-muted flex h-56 items-center justify-center rounded-xl">
                <Waves className="text-muted-foreground size-12" />
              </div>
              <h3 className="mt-5 font-semibold">Talk it through gently.</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                Slow down, name what feels heavy, and move one practical step at
                a time.
              </p>
            </CardContent>
          </Card>

          <article className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <MessageCircle className="size-5" aria-hidden="true" />
              <span className="bg-background/15 rounded-full px-3 py-1 text-xs">
                Weekly care
              </span>
            </div>
            <p className="mt-10 text-5xl font-semibold">+34%</p>
            <p className="mt-3 max-w-xs text-sm opacity-80">
              Clients reported better emotional regulation after four guided
              sessions.
            </p>
          </article>

          <Card className="rounded-2xl">
            <CardContent>
              <Quote className="text-primary size-6" aria-hidden="true" />
              <p className="mt-6 text-xl leading-8 font-medium">
                Support that makes room for your full story.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="bg-muted size-12 rounded-full" />
                <div>
                  <p className="text-sm font-medium">Maya Chen</p>
                  <p className="text-muted-foreground text-xs">
                    Clinical counselor
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default FeatureSerenityCards
