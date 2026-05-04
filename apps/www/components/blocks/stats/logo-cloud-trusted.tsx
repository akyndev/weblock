import { cn } from "@/lib/utils"
import {
  BadgeCheck,
  Bolt,
  CircleDot,
  Diamond,
  Hexagon,
  Orbit,
  Sparkle,
  Star
} from "lucide-react"

interface LogoCloudTrustedProps {
  className?: string
}

const companies = [
  { name: "Hexsmith", icon: Hexagon },
  { name: "Morse Star", icon: Star },
  { name: "Northline", icon: CircleDot },
  { name: "Railspeed", icon: Bolt },
  { name: "Ollio", icon: Orbit },
  { name: "PictelAI", icon: Sparkle },
  { name: "Astrix", icon: Diamond },
  { name: "Quixc", icon: BadgeCheck }
]

/**
 * @block logo-cloud-trusted
 * @title Logo Cloud Trusted
 * @description A subtle trusted-by logo strip for landing page social proof.
 * @category stats
 * @variants trusted
 * @registryDependencies
 */
export function LogoCloudTrusted({ className }: LogoCloudTrustedProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-16 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-medium">
          Trusted by fast-growing companies worldwide
        </p>

        <div className="mt-9 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          {companies.map((company) => {
            const Icon = company.icon

            return (
              <a
                key={company.name}
                href="#"
                className="text-muted-foreground hover:text-foreground flex items-center justify-center gap-2 text-sm font-semibold transition-colors"
              >
                <Icon className="size-5" aria-hidden="true" />
                <span>{company.name}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default LogoCloudTrusted
