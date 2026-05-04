import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Flower2 } from "lucide-react"

interface CtaSerenityFinalProps {
  className?: string
}

/**
 * @block cta-serenity-final
 * @title CTA Serenity Final
 * @description A textured final call-to-action for wellness landing pages.
 * @category cta
 * @variants final
 * @registryDependencies button
 */
export function CtaSerenityFinal({ className }: CtaSerenityFinalProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-primary text-primary-foreground relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-20 text-center shadow-sm">
        <div className="absolute inset-0 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
        <div className="relative mx-auto max-w-2xl">
          <Flower2 className="mx-auto size-6" aria-hidden="true" />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            Your journey to healing begins with one small step reaching out.
          </h2>
          <Button variant="secondary" className="mt-8 rounded-full">
            Book an Appointment
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CtaSerenityFinal
