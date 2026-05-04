import { BlockPreview } from "@/components/site/block-preview"
import { highlightCode } from "@/components/site/code-block"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { Button } from "@/components/ui/button"
import { blocks, categories } from "@/lib/blocks"
import { readBlockSource } from "@/lib/block-source"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"
import Link from "next/link"

const title = "Building Blocks for the Web"
const description =
  "Clean, modern building blocks. Copy and paste into your apps. Built on shadcn/ui. Open Source. Free forever."

export const metadata: Metadata = {
  title,
  description
}

interface BlocksBrowserPageProps {
  activeCategory?: string
}

export async function BlocksBrowserPage({
  activeCategory = "all"
}: BlocksBrowserPageProps) {
  const visibleBlocks =
    activeCategory === "all"
      ? blocks
      : blocks.filter((block) => block.category === activeCategory)
  const previews = await Promise.all(
    visibleBlocks.map(async (block) => {
      const source = await readBlockSource(block.files[0])
      const highlighted = await highlightCode(source)

      return {
        block,
        source,
        highlighted
      }
    })
  )

  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[calc(100svh-var(--header-height))] flex-col">
        <div id="blocks" className="container-wrapper scroll-mt-24">
          <div className="container flex items-center justify-between gap-4 py-4">
            <div className="relative min-w-0 overflow-hidden">
              <nav
                className="no-scrollbar flex items-center overflow-x-auto"
                aria-label="Block categories"
              >
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={category.href}
                    data-active={activeCategory === category.id}
                    className={cn(
                      "text-muted-foreground hover:text-primary data-[active=true]:text-primary flex h-7 shrink-0 items-center justify-center px-4 text-center text-base font-medium transition-colors",
                      category.id === "all" && "ps-0"
                    )}
                  >
                    {category.id === "all" ? "Featured" : category.label}
                  </Link>
                ))}
              </nav>
            </div>
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="me-7 hidden shadow-none lg:flex"
            >
              <Link href="/blocks/hero">Browse all blocks</Link>
            </Button>
          </div>
        </div>

        <section className="container-wrapper section-soft flex-1 md:py-12">
          <div className="container">
            <div className="flex flex-col gap-12 md:gap-24">
              {previews.map(({ block, source, highlighted }) => (
                <BlockPreview
                  key={block.name}
                  name={block.name}
                  title={block.title}
                  description={block.description}
                  code={source}
                  highlightedCode={highlighted}
                  files={block.files}
                  variants={block.variants}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

export default async function BlocksPage() {
  return <BlocksBrowserPage />
}
