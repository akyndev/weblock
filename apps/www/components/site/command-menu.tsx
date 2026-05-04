"use client"

import { blockCategories, getBlockDocsHref } from "@/lib/block-docs"
import { blocks } from "@/lib/blocks"
import { cn } from "@/lib/utils"
import { BookOpen, Box, FileText, Layers, Search, XIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { Dialog } from "radix-ui"
import * as React from "react"

type SearchGroup = {
  heading: string
  items: SearchItem[]
}

type SearchItem = {
  title: string
  description: string
  href: string
  keywords: string[]
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

const docsItems: SearchItem[] = [
  {
    title: "Introduction",
    description: "Beautifully designed sections built on shadcn/ui.",
    href: "/docs/introduction",
    keywords: ["getting started", "overview", "docs"],
    icon: BookOpen
  },
  {
    title: "Installation",
    description: "Install weblock blocks with the shadcn CLI.",
    href: "/docs/installation",
    keywords: ["setup", "cli", "pnpm"],
    icon: FileText
  },
  {
    title: "Theming",
    description: "Use shadcn CSS variables to reskin every block.",
    href: "/docs/theming",
    keywords: ["theme", "tokens", "css variables"],
    icon: FileText
  },
  {
    title: "Dark Mode",
    description: "Dark mode support through next-themes.",
    href: "/docs/dark-mode",
    keywords: ["theme", "next-themes", "dark"],
    icon: FileText
  },
  {
    title: "RTL Support",
    description: "Build blocks with logical spacing and positioning.",
    href: "/docs/rtl-support",
    keywords: ["rtl", "logical css", "direction"],
    icon: FileText
  }
]

const searchGroups: SearchGroup[] = [
  {
    heading: "Documentation",
    items: docsItems
  },
  {
    heading: "Blocks",
    items: blocks.map((block) => ({
      title: block.title,
      description: block.description,
      href: getBlockDocsHref(block),
      keywords: [
        block.name,
        block.category,
        ...block.registryDependencies,
        ...block.variants.map((variant) => variant.label)
      ],
      icon: Box
    }))
  },
  {
    heading: "Categories",
    items: blockCategories.map((category) => ({
      title: category.title,
      description: category.description,
      href: category.href,
      keywords: [category.id, "blocks", "category"],
      icon: Layers
    }))
  }
]

function normalize(value: string) {
  return value.toLowerCase().trim()
}

function itemMatches(item: SearchItem, query: string) {
  if (!query) {
    return true
  }

  const haystack = normalize(
    [item.title, item.description, item.href, ...item.keywords].join(" ")
  )

  return haystack.includes(query)
}

function getVisibleGroups(query: string) {
  const normalizedQuery = normalize(query)

  return searchGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => itemMatches(item, normalizedQuery))
    }))
    .filter((group) => group.items.length > 0)
}

function flattenGroups(groups: SearchGroup[]) {
  return groups.flatMap((group) => group.items)
}

export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const visibleGroups = React.useMemo(() => getVisibleGroups(query), [query])
  const visibleItems = React.useMemo(
    () => flattenGroups(visibleGroups),
    [visibleGroups]
  )

  React.useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((currentOpen) => !currentOpen)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  React.useEffect(() => {
    if (!open) {
      return
    }

    const focusTimeout = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => window.clearTimeout(focusTimeout)
  }, [open])

  function navigateTo(item: SearchItem) {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
    router.push(item.href)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((currentIndex) =>
        visibleItems.length === 0 ? 0 : (currentIndex + 1) % visibleItems.length
      )
    }

    if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((currentIndex) =>
        visibleItems.length === 0
          ? 0
          : (currentIndex - 1 + visibleItems.length) % visibleItems.length
      )
    }

    if (event.key === "Enter" && visibleItems[activeIndex]) {
      event.preventDefault()
      navigateTo(visibleItems[activeIndex])
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="border-input bg-background hover:bg-accent/50 hover:text-accent-foreground hidden h-8 w-full items-center justify-between gap-2 rounded-md border px-3 text-sm shadow-xs transition-colors md:flex md:w-64">
          <span className="flex min-w-0 items-center gap-2">
            <Search className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Search documentation...</span>
          </span>
          <kbd className="bg-muted text-muted-foreground pointer-events-none rounded border px-1.5 font-mono text-[10px] font-medium">
            ⌘ K
          </kbd>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content className="bg-popover text-popover-foreground data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 fixed top-[12%] left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 gap-0 overflow-hidden rounded-lg border p-0 shadow-lg duration-200">
          <Dialog.Title className="sr-only">Search documentation</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search weblock documentation, blocks, and block categories.
          </Dialog.Description>
          <div className="flex h-12 items-center border-b px-3">
            <Search
              className="text-muted-foreground me-2 size-4 shrink-0"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActiveIndex(0)
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="placeholder:text-muted-foreground h-11 w-full bg-transparent text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setActiveIndex(0)
                }}
                className="hover:bg-accent hover:text-accent-foreground text-muted-foreground ms-2 inline-flex size-7 items-center justify-center rounded-md transition-colors"
              >
                <XIcon className="size-4" aria-hidden="true" />
                <span className="sr-only">Clear search</span>
              </button>
            ) : null}
          </div>

          <div className="max-h-[min(420px,calc(100svh-12rem))] overflow-x-hidden overflow-y-auto p-1">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <div key={group.heading} className="overflow-hidden p-1">
                  <div className="text-muted-foreground px-2 py-1.5 text-xs font-medium">
                    {group.heading}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const itemIndex = visibleItems.findIndex(
                        (visibleItem) => visibleItem.href === item.href
                      )
                      const Icon = item.icon

                      return (
                        <button
                          key={item.href}
                          type="button"
                          onClick={() => navigateTo(item)}
                          onMouseMove={() => setActiveIndex(itemIndex)}
                          data-active={activeIndex === itemIndex}
                          className={cn(
                            "data-[active=true]:bg-accent data-[active=true]:text-accent-foreground relative flex w-full cursor-default items-center gap-3 rounded-sm px-2 py-2 text-start text-sm outline-hidden select-none"
                          )}
                        >
                          <Icon
                            className="text-muted-foreground size-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium">
                              {item.title}
                            </span>
                            <span className="text-muted-foreground block truncate text-xs">
                              {item.description}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-muted-foreground py-6 text-center text-sm">
                No results found.
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
