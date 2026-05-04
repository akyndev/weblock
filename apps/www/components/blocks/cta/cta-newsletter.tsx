import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { ArrowRight, Mail } from "lucide-react"

interface CtaNewsletterProps {
  className?: string
}

/**
 * @block cta-newsletter
 * @title CTA Newsletter
 * @description A conversion-focused newsletter CTA with an email form and trust copy.
 * @category cta
 * @variants newsletter
 * @registryDependencies button,badge,input
 */
export function CtaNewsletter({ className }: CtaNewsletterProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-card mx-auto max-w-5xl overflow-hidden rounded-2xl border shadow-sm">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.82fr] lg:p-10">
          <div>
            <Badge variant="secondary" className="gap-1.5">
              <Mail className="size-3.5" aria-hidden="true" />
              Weekly drops
            </Badge>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Get new sections before they hit the registry.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl md:text-lg">
              Receive production-ready block releases, theme notes, and
              practical layout recipes in your inbox.
            </p>
          </div>

          <div className="bg-background rounded-xl border p-4 sm:p-5">
            <form className="grid gap-3">
              <Input
                type="email"
                placeholder="you@example.com"
                aria-label="Email address"
                className="h-11"
              />
              <Button className="h-11">
                Join the list
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>
            <p className="text-muted-foreground mt-4 text-sm leading-6">
              No spam. Just crisp sections, implementation notes, and the
              occasional useful pattern.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {["Hero", "CTA", "Pricing"].map((item) => (
                <div
                  key={item}
                  className="bg-muted/40 rounded-lg border px-3 py-2 text-center text-xs font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaNewsletter
