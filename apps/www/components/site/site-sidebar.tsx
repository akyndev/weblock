"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { blockCategories, getBlockDocsHref } from "@/lib/block-docs"
import { blocks } from "@/lib/blocks"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

const gettingStarted = [
  { href: "/docs/introduction", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/dark-mode", label: "Dark Mode" },
  { href: "/docs/rtl-support", label: "RTL Support" }
]

export function SiteSidebar() {
  const pathname = usePathname()
  const activeBlockName = pathname.startsWith("/docs/blocks/")
    ? pathname.split("/").at(-1)
    : undefined

  return (
    <Sidebar
      className="sticky top-[calc(var(--header-height)+0.6rem)] z-30 hidden h-[calc(100svh-10rem)] overscroll-none bg-transparent [--sidebar-menu-width:--spacing(56)] lg:flex"
      collapsible="none"
    >
      <div className="h-9" />
      <div className="from-background via-background/80 to-background/50 absolute top-8 z-10 h-8 w-(--sidebar-menu-width) shrink-0 bg-linear-to-b blur-xs" />
      <div className="via-border absolute inset-e-2 top-12 bottom-0 hidden h-full w-px bg-linear-to-b from-transparent to-transparent lg:flex" />
      <SidebarContent className="no-scrollbar mx-auto w-(--sidebar-menu-width) overflow-x-hidden px-2">
        <SidebarGroup className="pt-6">
          <SidebarGroupLabel className="text-muted-foreground font-medium">
            Getting Started
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {gettingStarted.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className="data-[active=true]:border-accent data-[active=true]:bg-accent 3xl:fixed:w-full 3xl:fixed:max-w-48 relative h-7.5 w-fit overflow-visible border border-transparent text-[0.8rem] font-medium after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:rounded-md"
                  >
                    <Link href={item.href}>
                      <span className="absolute inset-0 flex w-(--sidebar-menu-width) bg-transparent" />
                      {item.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground font-medium">
            Blocks
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-3">
              {blockCategories.map((category) => {
                const categoryBlocks = blocks.filter(
                  (block) => block.category === category.id
                )
                const isCategoryActive = pathname === category.href
                const hasActiveBlock = categoryBlocks.some(
                  (block) => block.name === activeBlockName
                )

                return (
                  <SidebarMenuItem key={category.id}>
                    <div className="grid gap-0.5">
                      <SidebarMenuButton
                        asChild
                        isActive={isCategoryActive}
                        className={cn(
                          "data-[active=true]:border-accent data-[active=true]:bg-accent 3xl:fixed:w-full 3xl:fixed:max-w-48 relative h-7.5 w-fit overflow-visible border border-transparent text-[0.8rem] font-medium after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:rounded-md",
                          hasActiveBlock && "text-foreground"
                        )}
                      >
                        <Link href={category.href}>
                          <span className="absolute inset-0 flex w-(--sidebar-menu-width) bg-transparent" />
                          {category.title}
                        </Link>
                      </SidebarMenuButton>

                      <div className="grid gap-0.5 ps-3">
                        {categoryBlocks.map((block) => (
                          <SidebarMenuButton
                            key={block.name}
                            asChild
                            isActive={pathname === getBlockDocsHref(block)}
                            className="data-[active=true]:border-accent data-[active=true]:bg-accent text-muted-foreground data-[active=true]:text-accent-foreground relative h-7 w-fit overflow-visible border border-transparent text-[0.8rem] font-normal after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:rounded-md"
                          >
                            <Link href={getBlockDocsHref(block)}>
                              <span className="absolute inset-0 flex w-[calc(var(--sidebar-menu-width)---spacing(3))] bg-transparent" />
                              {block.title}
                            </Link>
                          </SidebarMenuButton>
                        ))}
                      </div>
                    </div>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="from-background via-background/80 to-background/50 sticky -bottom-1 z-10 h-16 shrink-0 bg-linear-to-t blur-xs" />
      </SidebarContent>
    </Sidebar>
  )
}
