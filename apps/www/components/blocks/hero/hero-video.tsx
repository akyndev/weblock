import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, Play } from "lucide-react"

interface HeroVideoProps {
  className?: string
}

/**
 * @block hero-video
 * @title Hero Video
 * @description A centered hero section with CTA buttons and a video-style product preview.
 * @category hero
 * @variants video
 * @registryDependencies button,badge
 */
export function HeroVideo({ className }: HeroVideoProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary">Launch-ready sections</Badge>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance md:text-6xl">
            Build the landing page before lunch.
          </h1>
          <p className="text-muted-foreground mt-6 text-lg text-balance md:text-xl">
            Start with a polished hero, add the right proof, and publish a page
            that already feels production-ready.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button>
              Browse blocks
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button variant="outline">
              Watch demo
              <Play className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="bg-card mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border shadow-2xl">
          <div className="bg-muted/50 flex h-12 items-center gap-2 border-b px-4">
            <span className="bg-muted-foreground/40 size-3 rounded-full" />
            <span className="bg-muted-foreground/30 size-3 rounded-full" />
            <span className="bg-muted-foreground/20 size-3 rounded-full" />
            <div className="bg-background text-muted-foreground ms-3 h-7 flex-1 rounded-md border px-3 py-1 text-start text-xs">
              weblock.dev/preview
            </div>
          </div>
          <div className="grid min-h-88 place-items-center p-6">
            <div className="bg-background/80 flex size-20 items-center justify-center rounded-full border shadow-lg">
              <Play className="ms-1 size-8" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroVideo
