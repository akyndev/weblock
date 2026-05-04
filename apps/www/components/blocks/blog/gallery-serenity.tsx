import { cn } from "@/lib/utils"

interface GallerySerenityProps {
  className?: string
}

const panels = [
  "md:col-span-7 h-72",
  "md:col-span-5 h-72",
  "md:col-span-4 h-52",
  "md:col-span-4 h-52",
  "md:col-span-4 h-52"
]

/**
 * @block gallery-serenity
 * @title Gallery Serenity
 * @description A therapy studio gallery grid using theme-aware visual placeholders.
 * @category blog
 * @variants gallery
 * @registryDependencies
 */
export function GallerySerenity({ className }: GallerySerenityProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-primary text-sm font-medium">Safe spaces</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">
          Inside Serenity Minds
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {panels.map((size, index) => (
            <div
              key={size}
              className={cn(
                "bg-muted relative overflow-hidden rounded-2xl border",
                size
              )}
            >
              <div className="bg-background/60 absolute inset-x-8 bottom-0 h-2/3 rounded-t-full" />
              <div className="bg-primary/15 absolute start-8 bottom-8 size-24 rounded-full" />
              <div className="bg-card absolute end-6 top-6 h-16 w-24 rounded-xl border shadow-sm" />
              <span className="sr-only">Therapy room view {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GallerySerenity
