"use client"

import { LogoIcon } from "@/components/site/icons"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import Link from "next/link"

const navItems = [
  { href: "/docs/introduction", label: "Docs" },
  { href: "/blocks", label: "Blocks" }
]

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="me-2 size-8 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="size-4" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 px-0">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Navigate weblock sections.</SheetDescription>
        </SheetHeader>
        <div className="border-border/40 border-b px-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <LogoIcon className="size-8" aria-hidden="true" />
            weblock
          </Link>
        </div>
        <nav className="grid gap-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
