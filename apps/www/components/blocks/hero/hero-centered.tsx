import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, Sparkles } from "lucide-react"

interface HeroCenteredProps {
  className?: string
}

function HeroActions() {
  return (
    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Button>
        Get Started
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
      <Button variant="outline">View on GitHub</Button>
    </div>
  )
}

function HeroCopy() {
  return (
    <>
      <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-6xl">
        Ship beautiful pages, faster.
      </h1>
      <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg md:text-xl">
        Production-ready sections built on shadcn/ui. Copy, paste, and make them
        yours.
      </p>
    </>
  )
}

function AnnouncementBadge() {
  return (
    <Badge variant="secondary" className="mb-6 gap-1.5">
      <Sparkles className="size-3.5" aria-hidden="true" />
      Introducing weblock
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </Badge>
  )
}

/**
 * @block hero-centered
 * @title Hero Centered
 * @description A centered hero section with headline, subtext, and CTA buttons.
 * @category hero
 * @variants centered,centered-with-badge,centered-with-image
 * @registryDependencies button,badge
 */
export function HeroCentered({ className }: HeroCenteredProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-24 ps-4 pe-4 text-center sm:ps-6 sm:pe-6 md:py-32 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="animate-fade-in-up mx-auto max-w-4xl">
        <HeroCopy />
        <HeroActions />
      </div>
    </section>
  )
}

export function HeroCenteredWithBadge({ className }: HeroCenteredProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-24 ps-4 pe-4 text-center sm:ps-6 sm:pe-6 md:py-32 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="animate-fade-in-up mx-auto max-w-4xl">
        <AnnouncementBadge />
        <HeroCopy />
        <HeroActions />
      </div>
    </section>
  )
}

export function HeroCenteredWithImage({ className }: HeroCenteredProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-24 ps-4 pe-4 text-center sm:ps-6 sm:pe-6 md:py-32 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="animate-fade-in-up mx-auto max-w-5xl">
        <AnnouncementBadge />
        <HeroCopy />
        <HeroActions />

        <div className="border-border/50 bg-card text-card-foreground mx-auto mt-16 max-w-4xl overflow-hidden rounded-xl border shadow-2xl">
          <div className="border-border/60 bg-muted/50 flex items-center gap-2 border-b py-3 ps-4 pe-4">
            <div className="flex gap-1.5">
              <span className="bg-destructive size-2.5 rounded-full" />
              <span className="bg-muted-foreground/50 size-2.5 rounded-full" />
              <span className="bg-primary size-2.5 rounded-full" />
            </div>
            <div className="border-border/70 bg-background ms-4 h-6 flex-1 rounded-md border" />
          </div>
          <div className="bg-muted/50 grid gap-4 p-6 text-start md:grid-cols-[1fr_0.75fr]">
            <div className="border-border bg-background rounded-lg border p-5">
              <div className="bg-foreground/15 h-4 w-1/3 rounded" />
              <div className="mt-6 grid gap-3">
                <div className="bg-muted h-3 rounded" />
                <div className="bg-muted h-3 w-11/12 rounded" />
                <div className="bg-muted h-3 w-2/3 rounded" />
              </div>
            </div>
            <div className="grid gap-4">
              <div className="border-border bg-background rounded-lg border p-4">
                <div className="bg-primary/10 h-12 rounded" />
                <div className="bg-muted mt-3 h-3 w-2/3 rounded" />
              </div>
              <div className="border-border bg-background rounded-lg border p-4">
                <div className="bg-secondary h-12 rounded" />
                <div className="bg-muted mt-3 h-3 w-3/4 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroCentered
