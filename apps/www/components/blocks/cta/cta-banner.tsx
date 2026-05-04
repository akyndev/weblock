import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface CtaBannerProps {
  className?: string
}

/**
 * @block cta-banner
 * @title CTA Banner
 * @description A full-width call-to-action banner with concise copy and actions.
 * @category cta
 * @variants banner
 * @registryDependencies button
 */
export function CtaBanner({ className }: CtaBannerProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-card mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl border p-6 shadow-sm md:flex-row md:items-center md:p-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Start with the page section, then make it yours.
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Copy a block, paste it into your app, and keep full ownership of the
            code.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button>
            Browse blocks
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button variant="outline">Read docs</Button>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner
