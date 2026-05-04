import { cn } from "@/lib/utils"
import { Flower2 } from "lucide-react"

interface FooterSerenityProps {
  className?: string
}

const groups = [
  ["About", "Therapists", "Services", "Stories"],
  ["Care", "Individual", "Couples", "Family"],
  ["Support", "FAQ", "Contact", "Privacy"]
]

/**
 * @block footer-serenity
 * @title Footer Serenity
 * @description A calm multi-column footer for therapy and wellness websites.
 * @category nav
 * @variants serenity
 * @registryDependencies
 */
export function FooterSerenity({ className }: FooterSerenityProps) {
  return (
    <footer
      className={cn(
        "bg-muted/50 text-foreground w-full border-t py-16 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <a href="#" className="flex items-center gap-2 font-semibold">
            <Flower2 className="text-primary size-4" aria-hidden="true" />
            Serenity Minds
          </a>
          <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-6">
            Compassionate therapy for calmer days, stronger relationships, and a
            deeper connection to yourself.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group[0]}>
            <h3 className="text-sm font-semibold">{group[0]}</h3>
            <div className="mt-4 grid gap-3">
              {group.slice(1).map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  )
}

export default FooterSerenity
