import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Quote } from "lucide-react"

interface TestimonialsStackProps {
  className?: string
}

const testimonials = [
  {
    quote:
      "The sections feel like a design system shortcut. We shipped the new docs landing page in an afternoon.",
    name: "Maya Chen",
    role: "Product Designer"
  },
  {
    quote:
      "Everything already respected our shadcn theme, so the blocks looked native the moment we pasted them in.",
    name: "Andre Hill",
    role: "Frontend Lead"
  },
  {
    quote:
      "It is the fastest way I have found to get from blank page to credible product story.",
    name: "Nora Patel",
    role: "Founder"
  }
]

/**
 * @block testimonials-stack
 * @title Testimonials Stack
 * @description A stacked social proof section with overlapping quote cards.
 * @category testimonials
 * @variants stack
 * @registryDependencies badge
 */
export function TestimonialsStack({ className }: TestimonialsStackProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <Badge variant="secondary">Loved by builders</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Teams use weblock when momentum matters.
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Keep the implementation flexible while starting from a layout that
            already understands product storytelling.
          </p>
        </div>

        <div className="grid gap-4">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={cn(
                "bg-card rounded-2xl border p-6 shadow-sm",
                index === 1 && "lg:ms-10",
                index === 2 && "lg:ms-20"
              )}
            >
              <Quote className="text-muted-foreground size-5" />
              <p className="mt-4 text-lg leading-8 text-balance">
                “{testimonial.quote}”
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="bg-muted flex size-10 items-center justify-center rounded-full text-sm font-semibold">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-medium">{testimonial.name}</div>
                  <div className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsStack
