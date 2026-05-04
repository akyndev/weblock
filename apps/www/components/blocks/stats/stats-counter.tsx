import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatsCounterProps {
  className?: string
}

const stats = [
  { value: "30+", label: "planned V1 blocks" },
  { value: "100%", label: "copy-paste source" },
  { value: "0", label: "runtime package lock-in" },
  { value: "RTL", label: "layout ready" }
]

/**
 * @block stats-counter
 * @title Stats Counter
 * @description A simple metrics section with large counters and supporting labels.
 * @category stats
 * @variants counters
 * @registryDependencies badge
 */
export function StatsCounter({ className }: StatsCounterProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Badge variant="secondary">By the numbers</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Built for projects that need speed without surrendering control.
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-2xl border p-6">
              <div className="text-4xl font-bold tracking-tight">
                {stat.value}
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {stat.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
