import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface StatsSerenityServicesProps {
  className?: string
}

const tags = [
  "Therapy",
  "Couples",
  "Anxiety",
  "Stress",
  "Trauma",
  "Mindfulness",
  "Family",
  "Youth"
]

const stats = [
  ["2+", "years with our care team"],
  ["95%", "clients feel better supported"],
  ["12+", "licensed specialists"],
  ["1000+", "sessions completed"]
]

/**
 * @block stats-serenity-services
 * @title Stats Serenity Services
 * @description A rounded services and metrics panel for therapy landing pages.
 * @category stats
 * @variants service-stats
 * @registryDependencies
 */
export function StatsSerenityServices({
  className
}: StatsSerenityServicesProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-muted/50 mx-auto max-w-6xl rounded-3xl border p-6 md:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight md:text-4xl">
            Explore our core services and discover the right support.
          </h2>
          <a
            href="#"
            className="bg-background hover:bg-accent flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
            <span className="sr-only">Explore services</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-background rounded-full border px-3 py-1 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label}>
              <p className="text-3xl font-semibold tracking-tight">{value}</p>
              <p className="text-muted-foreground mt-2 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSerenityServices
