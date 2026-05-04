import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Quote } from "lucide-react"

interface TestimonialsGridProps {
  className?: string
}

const testimonials = [
  {
    quote:
      "The sections feel like they were designed for our app, not dropped in from another product.",
    name: "Maya Chen",
    role: "Founder, Northstar"
  },
  {
    quote:
      "We shipped a new marketing page in one afternoon and still kept full control of the code.",
    name: "Jordan Ellis",
    role: "Engineering Lead"
  },
  {
    quote:
      "The theme tokens did all the work. It matched our shadcn setup instantly.",
    name: "Ari Lawson",
    role: "Product Designer"
  }
]

/**
 * @block testimonials-grid
 * @title Testimonials Grid
 * @description A balanced testimonial section with quote cards and avatar initials.
 * @category testimonials
 * @variants grid
 * @registryDependencies badge
 */
export function TestimonialsGrid({ className }: TestimonialsGridProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Badge variant="secondary">Loved by builders</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Sections that feel handcrafted, without the blank canvas.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="bg-card flex min-h-72 flex-col rounded-xl border p-6 shadow-sm"
            >
              <Quote className="text-muted-foreground size-5" aria-hidden />
              <p className="text-card-foreground mt-6 text-lg leading-8">
                “{item.quote}”
              </p>
              <div className="mt-auto flex items-center gap-3 pt-8">
                <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-full text-sm font-semibold">
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-muted-foreground text-sm">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsGrid
