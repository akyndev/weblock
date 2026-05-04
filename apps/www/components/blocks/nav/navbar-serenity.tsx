import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Flower2 } from "lucide-react"

interface NavbarSerenityProps {
  className?: string
}

const links = ["About", "Services", "Pricing", "Stories"]

/**
 * @block navbar-serenity
 * @title Navbar Serenity
 * @description A calm wellness navbar with light links and a compact booking button.
 * @category nav
 * @variants serenity
 * @registryDependencies button
 */
export function NavbarSerenity({ className }: NavbarSerenityProps) {
  return (
    <header
      className={cn(
        "bg-background text-foreground w-full py-5 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center">
        <a href="#" className="flex items-center gap-2 text-sm font-semibold">
          <Flower2 className="text-primary size-4" aria-hidden="true" />
          Serenity Minds
        </a>
        <nav className="mx-auto hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
        <Button size="sm" className="ms-auto rounded-full px-5">
          Book a Visit
        </Button>
      </div>
    </header>
  )
}

export default NavbarSerenity
