import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Banknote,
  CreditCard,
  ReceiptText,
  Send,
  ShieldCheck
} from "lucide-react"
import type { ComponentType, SVGProps } from "react"

interface HeroFintechProps {
  className?: string
}

type FloatingTokenProps = {
  className?: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
}

function FloatingToken({ className, icon: Icon, label }: FloatingTokenProps) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground hidden rounded-2xl border p-3 shadow-2xl md:block",
        className
      )}
      aria-hidden="true"
    >
      <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
        <Icon className="size-5" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
}

function MoneyStack({ className }: { className?: string }) {
  return (
    <div
      className={cn("hidden w-34 -rotate-12 md:block", className)}
      aria-hidden="true"
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="bg-card -mt-8 flex h-18 items-center justify-between rounded-lg border p-3 shadow-xl first:mt-0"
          style={{ marginInlineStart: `${index * 0.65}rem` }}
        >
          <span className="bg-primary/15 size-8 rounded-full" />
          <span className="grid gap-1">
            <span className="bg-muted h-1.5 w-12 rounded-full" />
            <span className="bg-muted h-1.5 w-8 rounded-full" />
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * @block hero-fintech
 * @title Hero Fintech
 * @description A centered fintech hero with floating payment visuals and a strong call-to-action.
 * @category hero
 * @variants fintech
 * @registryDependencies button,badge
 */
export function HeroFintech({ className }: HeroFintechProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground relative isolate w-full overflow-hidden py-24 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-32 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-muted/40 absolute inset-x-0 top-0 -z-10 mx-auto h-64 max-w-5xl rounded-full blur-3xl" />

      <FloatingToken
        icon={CreditCard}
        label="Card payment"
        className="absolute inset-s-[14%] top-32 rotate-[-18deg]"
      />
      <FloatingToken
        icon={Send}
        label="Send money"
        className="absolute start-1/2 top-20 -translate-x-1/2 rotate-12"
      />
      <FloatingToken
        icon={ReceiptText}
        label="Receipt"
        className="absolute end-[12%] top-40 rotate-6"
      />
      <MoneyStack className="absolute start-[10%] bottom-28" />
      <FloatingToken
        icon={Banknote}
        label="Cash wallet"
        className="absolute end-[18%] bottom-32 rotate-3"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Badge variant="outline" className="bg-background/80 rounded-full px-4">
          Next-gen payment platform
        </Badge>

        <h1 className="mt-7 max-w-4xl text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
          <span className="text-primary/70">Move Money</span> Smarter, Faster
          with AxionPay
        </h1>

        <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-7 md:text-lg">
          Accept, send, and manage payments globally with a unified platform
          designed for modern businesses. Secure, scalable, and built for speed.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button size="lg" className="rounded-full px-7">
            Get Started Free
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-7">
            View Demo
          </Button>
        </div>

        <div className="text-muted-foreground mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
          {["Bank-grade security", "Global payouts", "No setup fees"].map(
            (item) => (
              <div key={item} className="flex items-center gap-2">
                <ShieldCheck
                  className="text-primary size-4"
                  aria-hidden="true"
                />
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroFintech
