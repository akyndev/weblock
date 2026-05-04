import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Blocks, Clock3, GitFork, Sparkles } from "lucide-react"

interface StatsMetricsProps {
  className?: string
}

const stats = [
  {
    value: "30+",
    label: "planned V1 blocks",
    icon: Blocks
  },
  {
    value: "0ms",
    label: "runtime animation cost",
    icon: Clock3
  },
  {
    value: "100%",
    label: "copy-paste ownership",
    icon: GitFork
  },
  {
    value: "2",
    label: "themes out of the box",
    icon: Sparkles
  }
]

/**
 * @block stats-metrics
 * @title Stats Metrics
 * @description A concise metrics section with icon-backed stat cards.
 * @category stats
 * @variants icon-stats
 * @registryDependencies badge
 */
export function StatsMetrics({ className }: StatsMetricsProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="bg-card rounded-2xl border p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <div>
              <Badge variant="secondary">Metrics</Badge>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
                Built for practical velocity.
              </h2>
            </div>
            <p className="text-muted-foreground md:text-lg">
              weblock focuses on useful page sections, predictable styling, and
              code that teams can own for the long term.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon

              return (
                <article
                  key={stat.label}
                  className="bg-background rounded-xl border p-5"
                >
                  <div className="bg-muted flex size-10 items-center justify-center rounded-lg">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <p className="mt-6 text-4xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground mt-2 text-sm">
                    {stat.label}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsMetrics
