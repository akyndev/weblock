import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface BlogGridProps {
  className?: string
}

const posts = [
  "How to structure a shadcn landing page",
  "Designing blocks that survive theme changes",
  "Copy-paste UI as a product workflow"
]

/**
 * @block blog-grid
 * @title Blog Grid
 * @description A three-card article grid for product blogs and resource libraries.
 * @category blog
 * @variants grid
 * @registryDependencies button,badge
 */
export function BlogGrid({ className }: BlogGridProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Badge variant="secondary">Resources</Badge>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Practical notes for shipping better pages.
            </h2>
          </div>
          <Button variant="outline">
            View all posts
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={post}
              className="group bg-card overflow-hidden rounded-2xl border shadow-sm"
            >
              <div className="bg-muted/50 grid aspect-video place-items-center border-b">
                <span className="text-muted-foreground font-mono text-sm">
                  0{index + 1}
                </span>
              </div>
              <div className="p-5">
                <Badge variant="outline">Guide</Badge>
                <h3 className="mt-4 text-xl font-semibold text-balance">
                  {post}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  Learn the small decisions that make page sections easier to
                  copy, theme, and maintain.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                  Read more
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogGrid
