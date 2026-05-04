import { cn } from "@/lib/utils"
import { LayoutTemplate } from "lucide-react"

interface FooterMulticolProps {
  className?: string
}

const groups = [
  { title: "Product", links: ["Blocks", "Templates", "Registry"] },
  { title: "Docs", links: ["Introduction", "Theming", "RTL"] },
  { title: "Community", links: ["GitHub", "Discussions", "Roadmap"] }
]

/**
 * @block footer-multicol
 * @title Footer Multi Column
 * @description A multi-column footer with brand copy and grouped navigation links.
 * @category nav
 * @variants multicol
 * @registryDependencies
 */
export function FooterMulticol({ className }: FooterMulticolProps) {
  return (
    <footer
      className={cn(
        "bg-background text-foreground w-full border-t py-12 ps-4 pe-4 sm:ps-6 sm:pe-6 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_2fr]">
        <div className="max-w-sm">
          <a href="#" className="inline-flex items-center gap-2 font-semibold">
            <LayoutTemplate className="size-5" aria-hidden="true" />
            weblock
          </a>
          <p className="text-muted-foreground mt-4 text-sm leading-6">
            Copy-paste sections built on shadcn/ui, Tailwind CSS, and your
            project theme.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium">{group.title}</h3>
              <ul className="mt-3 grid gap-2">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default FooterMulticol
