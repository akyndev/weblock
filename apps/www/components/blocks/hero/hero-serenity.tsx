import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ArrowRight, CalendarDays, Heart, Sparkles } from "lucide-react"

interface HeroSerenityProps {
  className?: string
}

/**
 * @block hero-serenity
 * @title Hero Serenity
 * @description A soft therapy hero with layered profile cards and booking actions.
 * @category hero
 * @variants serenity
 * @registryDependencies button,badge,avatar,card
 */
export function HeroSerenity({ className }: HeroSerenityProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <Badge variant="secondary" className="rounded-full">
            <Sparkles className="size-3" aria-hidden="true" />
            Therapy for modern life
          </Badge>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            You deserve to feel better. Peace begins with us.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-xl leading-7 md:text-lg">
            Compassionate counseling, practical tools, and steady support for
            individuals, couples, and families.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="rounded-full">
              Start a Session
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button variant="outline" className="rounded-full">
              Meet Therapists
            </Button>
          </div>
          <div className="mt-7 flex items-center gap-3 text-sm">
            <AvatarGroup>
              {["A", "M", "R"].map((initial) => (
                <Avatar key={initial}>
                  <AvatarFallback>{initial}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            <span className="text-muted-foreground">
              Trusted by 12,000+ clients seeking calmer days.
            </span>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-xl gap-4 sm:grid-cols-[1fr_0.72fr]">
          <div className="bg-muted relative min-h-100 overflow-hidden rounded-3xl border p-4 shadow-sm">
            <div className="bg-background/70 absolute end-4 top-4 rounded-full px-3 py-1 text-xs font-medium">
              Available today
            </div>
            <div className="bg-primary/10 absolute inset-x-8 top-16 h-40 rounded-full blur-3xl" />
            <div className="bg-background/70 relative mt-12 flex h-62 items-end justify-center rounded-2xl border">
              <div className="bg-primary/15 size-32 rounded-full" />
              <div className="bg-card absolute bottom-5 w-42 rounded-2xl border p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <Heart className="text-primary size-4" aria-hidden="true" />
                  <span className="text-sm font-medium">Calm check-in</span>
                </div>
                <div className="mt-3 grid gap-2">
                  <span className="bg-muted h-2 rounded-full" />
                  <span className="bg-muted h-2 w-3/4 rounded-full" />
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <div className="bg-card flex items-center gap-3 rounded-full border px-3 py-2 text-sm shadow-sm">
                <CalendarDays className="size-4" aria-hidden="true" />
                Book a free 15 minute call
              </div>
              <div className="bg-card rounded-full border px-3 py-2 text-sm shadow-sm">
                Find the right therapist
              </div>
            </div>
          </div>

          <aside className="grid gap-4">
            <Card className="rounded-3xl">
              <CardContent>
                <CardTitle className="text-lg">You Deserve Peace</CardTitle>
                <CardDescription className="mt-2 leading-6">
                  Private sessions built around your pace and your story.
                </CardDescription>
              </CardContent>
            </Card>
            <div className="bg-muted relative min-h-64 overflow-hidden rounded-3xl border p-4">
              <div className="bg-background/80 absolute inset-x-5 bottom-5 rounded-2xl border p-3 shadow-sm">
                <p className="text-sm font-medium">Ava Monroe</p>
                <p className="text-muted-foreground text-xs">
                  Trauma-informed therapist
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default HeroSerenity
