import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

interface HeroSplitProps {
  className?: string
}

/**
 * @block hero-split
 * @title Hero Split
 * @description A split hero section with product copy, CTA buttons, and a dashboard preview.
 * @category hero
 * @variants split
 * @registryDependencies button,badge
 */
export function HeroSplit({ className }: HeroSplitProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <Badge variant="secondary" className="gap-1.5">
            <Sparkles className="size-3.5" aria-hidden="true" />
            New starter sections
          </Badge>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
            Launch a polished product page in minutes.
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-lg md:text-xl">
            Assemble beautiful, theme-aware sections that look native in any
            shadcn/ui project.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button>
              Browse sections
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button variant="outline">View templates</Button>
          </div>
          <div className="text-muted-foreground mt-8 grid gap-3 text-sm sm:grid-cols-3">
            {["Dark mode ready", "RTL friendly", "No vendor lock-in"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="text-foreground size-4"
                    aria-hidden="true"
                  />
                  {item}
                </div>
              )
            )}
          </div>
        </div>

        <div className="relative">
          <div className="bg-muted absolute inset-0 -z-10 rounded-4xl blur-3xl" />
          <div className="bg-card overflow-hidden rounded-xl border shadow-2xl">
            <div className="bg-muted/40 flex items-center gap-2 border-b px-4 py-3">
              <span className="bg-destructive size-2.5 rounded-full" />
              <span className="bg-muted-foreground/40 size-2.5 rounded-full" />
              <span className="bg-primary size-2.5 rounded-full" />
              <div className="bg-background ms-4 h-6 flex-1 rounded-md border" />
            </div>
            <div className="grid gap-4 p-5">
              <div className="grid gap-4 sm:grid-cols-[1fr_0.72fr]">
                <div className="bg-background rounded-lg border p-5">
                  <div className="bg-muted h-3 w-24 rounded" />
                  <div className="bg-muted/70 mt-6 h-28 rounded-lg" />
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="bg-card h-16 rounded-lg border" />
                    <div className="bg-card h-16 rounded-lg border" />
                    <div className="bg-card h-16 rounded-lg border" />
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="bg-background rounded-lg border p-4">
                    <div className="bg-primary/10 h-16 rounded-md" />
                    <div className="bg-muted mt-3 h-3 w-3/4 rounded" />
                  </div>
                  <div className="bg-background rounded-lg border p-4">
                    <div className="bg-muted h-16 rounded-md" />
                    <div className="bg-muted mt-3 h-3 w-2/3 rounded" />
                  </div>
                </div>
              </div>
              <div className="bg-background rounded-lg border p-4">
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: 18 }).map((_, index) => (
                    <div
                      key={index}
                      className="bg-muted h-8 rounded-md"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSplit
