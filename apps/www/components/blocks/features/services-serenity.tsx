import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, HeartHandshake, Leaf, Users, Waves } from "lucide-react"

interface ServicesSerenityProps {
  className?: string
}

const services = [
  {
    title: "Individual Therapy",
    text: "One-on-one sessions for anxiety, stress, grief, boundaries, and self-understanding.",
    icon: Leaf
  },
  {
    title: "Couples Counseling",
    text: "Repair communication, rebuild trust, and learn healthier conflict patterns together.",
    icon: HeartHandshake
  },
  {
    title: "Family Therapy",
    text: "Support for changing family dynamics, transitions, and difficult conversations.",
    icon: Users
  },
  {
    title: "Youth Counseling",
    text: "Age-aware support for teens navigating pressure, identity, school, and relationships.",
    icon: Waves
  }
]

/**
 * @block services-serenity
 * @title Services Serenity
 * @description A calm service list for therapy and wellness landing pages.
 * @category features
 * @variants service-list
 * @registryDependencies button
 */
export function ServicesSerenity({ className }: ServicesSerenityProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-primary text-sm font-medium">Our services</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">
              How we help you heal
            </h2>
          </div>
          <Button variant="secondary" className="w-fit rounded-full">
            View all services
          </Button>
        </div>

        <div className="mt-10 divide-y border-y">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <a
                key={service.title}
                href="#"
                className="group grid gap-4 py-6 no-underline md:grid-cols-[0.45fr_1fr_auto] md:items-center"
              >
                <div className="flex items-center gap-3 font-medium">
                  <Icon className="text-primary size-4" aria-hidden="true" />
                  {service.title}
                </div>
                <p className="text-muted-foreground max-w-2xl text-sm leading-6">
                  {service.text}
                </p>
                <span className="bg-muted group-hover:bg-primary group-hover:text-primary-foreground flex size-8 items-center justify-center rounded-full transition-colors">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSerenity
