import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Landmark } from "lucide-react"

interface NavbarFintechProps {
  className?: string
}

const links = ["Home", "Features", "Pricing", "Integrations", "Blog"]

/**
 * @block navbar-fintech
 * @title Navbar Fintech
 * @description A rounded fintech navbar with centered links and a pill call-to-action.
 * @category nav
 * @variants fintech
 * @registryDependencies button
 */
export function NavbarFintech({ className }: NavbarFintechProps) {
  return (
    <header
      className={cn(
        "bg-background text-foreground w-full py-5 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="bg-muted/60 mx-auto flex h-14 max-w-6xl items-center rounded-full border px-3 shadow-sm backdrop-blur">
        <a href="#" className="flex items-center gap-2 ps-2 font-semibold">
          <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full">
            <Landmark className="size-4" aria-hidden="true" />
          </span>
          AxionPay
        </a>

        <nav className="mx-auto hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-muted-foreground hover:text-foreground rounded-full px-4 py-2 text-sm font-medium transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        <Button size="sm" className="ms-auto rounded-full px-5">
          Get Started
        </Button>
      </div>
    </header>
  )
}

export default NavbarFintech
