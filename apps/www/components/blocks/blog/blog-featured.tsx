import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, CalendarDays } from "lucide-react"

interface BlogFeaturedProps {
  className?: string
}

const posts = [
  "Designing sections around semantic tokens",
  "How to build copy-paste components that last",
  "A practical guide to RTL-ready layouts"
]

/**
 * @block blog-featured
 * @title Blog Featured
 * @description A featured article section with supporting post links.
 * @category blog
 * @variants featured
 * @registryDependencies button,badge
 */
export function BlogFeatured({ className }: BlogFeaturedProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge variant="secondary">From the journal</Badge>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Notes on building better interface sections.
            </h2>
          </div>
          <Button variant="outline">
            View all
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="bg-card overflow-hidden rounded-xl border shadow-sm">
            <div className="bg-muted/60 grid min-h-64 place-items-center p-8">
              <div className="grid w-full max-w-sm gap-3">
                <div className="bg-background h-4 w-1/2 rounded" />
                <div className="bg-background h-24 rounded-xl shadow-sm" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-background h-16 rounded-lg" />
                  <div className="bg-background h-16 rounded-lg" />
                  <div className="bg-background h-16 rounded-lg" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <CalendarDays className="size-4" aria-hidden="true" />
                Design systems
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                The anatomy of a block that developers actually keep.
              </h3>
              <p className="text-muted-foreground mt-3">
                A block should be beautiful at first paste, but simple enough to
                become part of the user’s own product system.
              </p>
            </div>
          </article>

          <div className="grid gap-4">
            {posts.map((post) => (
              <article
                key={post}
                className="group bg-card hover:bg-muted/40 rounded-xl border p-5 shadow-sm transition-colors"
              >
                <p className="text-muted-foreground text-sm">Guide</p>
                <h3 className="mt-3 text-lg font-semibold">{post}</h3>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                  Read article
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogFeatured
