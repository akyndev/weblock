import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CalendarCheck, HeartPulse, ShieldCheck } from "lucide-react"

interface CtaSerenitySplitProps {
  className?: string
}

/**
 * @block cta-serenity-split
 * @title CTA Serenity Split
 * @description A split wellness CTA with a therapy room visual and reassurance points.
 * @category cta
 * @variants split
 * @registryDependencies button
 */
export function CtaSerenitySplit({ className }: CtaSerenitySplitProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-muted/50 mx-auto grid max-w-6xl gap-8 rounded-3xl border p-4 md:grid-cols-[0.9fr_1.1fr] md:p-8 lg:p-10">
        <div className="bg-background flex min-h-96 items-end justify-center rounded-2xl border p-6">
          <div className="flex items-end gap-6">
            <div className="bg-muted h-40 w-24 rounded-t-full" />
            <div className="bg-primary/15 h-52 w-30 rounded-t-full" />
            <div className="bg-muted h-32 w-20 rounded-t-full" />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-primary text-sm font-medium">Start gently</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            Steps toward mental emotional peace
          </h2>
          <p className="text-muted-foreground mt-5 max-w-xl leading-7">
            Your first session is a calm conversation. We listen, understand
            your needs, and shape a path that feels supportive and realistic.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Private care", icon: ShieldCheck },
              { label: "Flexible visits", icon: CalendarCheck },
              { label: "Whole-person support", icon: HeartPulse }
            ].map((item) => {
              const Icon = item.icon

              return (
                <div key={item.label} className="text-sm">
                  <Icon className="text-primary size-5" aria-hidden="true" />
                  <p className="mt-3 font-medium">{item.label}</p>
                </div>
              )
            })}
          </div>

          <Button className="mt-9 w-fit rounded-full">Book a Session</Button>
        </div>
      </div>
    </section>
  )
}

export default CtaSerenitySplit
