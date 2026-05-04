import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LayoutTemplate } from "lucide-react"

interface NavbarMinimalProps {
  className?: string
}

const links = ["Docs", "Blocks", "Examples", "GitHub"]

/**
 * @block navbar-minimal
 * @title Navbar Minimal
 * @description A minimal sticky navbar with centered links and a call-to-action button.
 * @category nav
 * @variants minimal
 * @registryDependencies button
 */
export function NavbarMinimal({ className }: NavbarMinimalProps) {
  return (
    <header
      className={cn(
        "bg-background/95 text-foreground sticky top-0 z-40 w-full border-b backdrop-blur",
        className
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <LayoutTemplate className="size-5" aria-hidden="true" />
          weblock
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-muted-foreground hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
        <Button className="ms-auto" size="sm">
          Get started
        </Button>
      </div>
    </header>
  )
}

export default NavbarMinimal
