import { CommandMenu } from "@/components/site/command-menu"
import { GitHubIcon, LogoIcon } from "@/components/site/icons"
import { MobileNav } from "@/components/site/mobile-nav"
import { SiteConfig } from "@/components/site/site-config"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

const navItems = [
  { href: "/docs/introduction", label: "Docs" },
  { href: "/blocks", label: "Blocks" }
]

export function SiteHeader() {
  return (
    <header className="bg-background sticky top-0 z-50 w-full">
      <div className="container-wrapper 3xl:fixed:px-0 px-6">
        <div className="3xl:fixed:container flex h-(--header-height) items-center **:data-[slot=separator]:h-4!">
          <MobileNav />

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden h-8 gap-2 px-2 font-semibold lg:flex"
          >
            <Link href="/">
              <LogoIcon className="size-5" aria-hidden="true" />
              <span>weblock</span>
            </Link>
          </Button>

          <nav className="hidden items-center gap-0 lg:flex">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                asChild
                size="sm"
                className="px-2.5"
              >
                <Link href={item.href} className="relative items-center">
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2 md:flex-1 md:justify-end">
            <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
              <CommandMenu />
            </div>
            <Separator
              orientation="vertical"
              className="ms-2 hidden lg:block"
            />
            <Link
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:bg-accent hover:text-accent-foreground inline-flex size-8 items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors sm:w-auto sm:px-2"
            >
              <GitHubIcon className="size-4" aria-hidden="true" />
              <span className="text-muted-foreground hidden sm:inline">0</span>
            </Link>
            <Separator orientation="vertical" className="3xl:flex hidden" />
            <SiteConfig className="3xl:flex hidden" />
            <Separator orientation="vertical" />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
