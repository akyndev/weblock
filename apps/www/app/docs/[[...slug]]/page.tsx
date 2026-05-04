import { DocsBlockPreview } from "@/components/site/docs-block-preview"
import { DocsTableOfContents } from "@/components/site/docs-toc"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    blockCategories,
    getBlockCategory,
    getBlockDocsHref,
    getBlocksByCategory,
    getComponentName
} from "@/lib/block-docs"
import { blocks, getBlock, type Block } from "@/lib/blocks"
import { source } from "@/lib/source"
import { getMDXComponents } from "@/mdx-components"
import { findNeighbour } from "fumadocs-core/page-tree"
import type { TOCItemType } from "fumadocs-core/toc"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import type { MDXContent } from "mdx/types"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

type PageProps = {
  params: Promise<{ slug?: string[] }>
}

export function generateStaticParams() {
  return [
    ...source.generateParams(),
    ...blockCategories.map((category) => ({
      slug: ["blocks", category.id]
    })),
    ...blocks.map((block) => ({
      slug: ["blocks", block.name]
    }))
  ]
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = source.getPage(slug)

  if (page) {
    return {
      title: page.data.title,
      description: page.data.description
    }
  }

  const generatedPage = getGeneratedDocsPage(slug)

  if (!generatedPage) {
    notFound()
  }

  return {
    title: generatedPage.title,
    description: generatedPage.description
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const page = source.getPage(slug)

  if (page) {
    const pageData = page.data as typeof page.data & {
      body: MDXContent
      toc: TOCItemType[]
    }
    const MDX = pageData.body
    const neighbours = findNeighbour(source.pageTree, page.url)

    return (
      <DocsPageShell
        title={pageData.title}
        description={pageData.description}
        toc={pageData.toc}
        previous={neighbours.previous}
        next={neighbours.next}
      >
        <MDX components={getMDXComponents()} />
      </DocsPageShell>
    )
  }

  const generatedPage = getGeneratedDocsPage(slug)

  if (!generatedPage) {
    notFound()
  }

  return (
    <DocsPageShell
      title={generatedPage.title}
      description={generatedPage.description}
      toc={generatedPage.toc}
    >
      {generatedPage.content}
    </DocsPageShell>
  )
}

type NavigationItem = {
  name: ReactNode
  url: string
}

type DocsPageShellProps = {
  title: string
  description?: string
  toc?: TOCItemType[]
  previous?: NavigationItem
  next?: NavigationItem
  children: ReactNode
}

function DocsPageShell({
  children,
  description,
  next,
  previous,
  title,
  toc = []
}: DocsPageShellProps) {
  return (
    <div
      data-slot="docs"
      className="flex scroll-mt-24 items-stretch pb-8 text-[1.05rem] sm:text-[15px] xl:w-full"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-(--top-spacing) shrink-0" />
        <div className="mx-auto flex w-full max-w-160 min-w-0 flex-1 flex-col gap-6 px-4 py-6 text-neutral-800 md:px-0 lg:py-8 dark:text-neutral-300">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between md:items-start">
              <h1 className="scroll-m-24 text-3xl font-semibold tracking-tight sm:text-3xl">
                {title}
              </h1>
              <div className="docs-nav flex items-center gap-2">
                <div className="ms-auto flex gap-2">
                  {previous && (
                    <Button
                      variant="secondary"
                      size="icon"
                      className="size-8 shadow-none md:size-7"
                      asChild
                    >
                      <Link href={previous.url}>
                        <ArrowLeft />
                        <span className="sr-only">Previous</span>
                      </Link>
                    </Button>
                  )}
                  {next && (
                    <Button
                      variant="secondary"
                      size="icon"
                      className="size-8 shadow-none md:size-7"
                      asChild
                    >
                      <Link href={next.url}>
                        <span className="sr-only">Next</span>
                        <ArrowRight />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
            {description && (
              <p className="text-muted-foreground text-[1.05rem] text-balance sm:text-base md:max-w-[80%]">
                {description}
              </p>
            )}
          </div>

          <div className="[&_code]:bg-muted w-full flex-1 pb-16 sm:pb-0 [&_a]:font-medium [&_a]:no-underline [&_a]:underline-offset-4 [&_a:hover]:underline [&_blockquote]:mt-6 [&_blockquote]:border-s-2 [&_blockquote]:ps-6 [&_code]:rounded-md [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_h2]:mt-10 [&_h2]:scroll-m-24 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h3]:mt-8 [&_h3]:scroll-m-24 [&_h3]:text-xl [&_h3]:font-semibold [&_h4]:mt-8 [&_h4]:scroll-m-24 [&_h4]:text-lg [&_h4]:font-semibold [&_li]:mt-2 [&_ol]:my-6 [&_ol]:ms-6 [&_ol]:list-decimal [&_p]:leading-7 [&_p:not(:first-child)]:mt-6 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_strong]:font-semibold [&_table]:my-6 [&_table]:w-full [&_table]:overflow-y-auto [&_td]:border [&_td]:px-4 [&_td]:py-2 [&_th]:border [&_th]:px-4 [&_th]:py-2 [&_th]:text-start [&_tr]:m-0 [&_tr]:border-t [&_tr]:p-0 [&_ul]:my-6 [&_ul]:ms-6 [&_ul]:list-disc">
            {children}
          </div>

          <div className="hidden h-16 w-full items-center gap-2 px-4 sm:flex sm:px-0">
            {previous && (
              <Button
                variant="secondary"
                size="sm"
                asChild
                className="shadow-none"
              >
                <Link href={previous.url}>
                  <ArrowLeft /> {previous.name}
                </Link>
              </Button>
            )}
            {next && (
              <Button
                variant="secondary"
                size="sm"
                className="ms-auto shadow-none"
                asChild
              >
                <Link href={next.url}>
                  {next.name} <ArrowRight />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="sticky top-[calc(var(--header-height)+1px)] z-30 ms-auto hidden h-[90svh] w-(--sidebar-width) flex-col gap-4 overflow-hidden overscroll-none pb-8 xl:flex">
        <div className="h-(--top-spacing) shrink-0" />
        {toc.length ? (
          <div className="no-scrollbar flex flex-col gap-8 overflow-y-auto px-8">
            <DocsTableOfContents toc={toc} />
          </div>
        ) : null}
      </div>
    </div>
  )
}

type GeneratedDocsPage = {
  title: string
  description: string
  toc: TOCItemType[]
  content: ReactNode
}

function getGeneratedDocsPage(slug?: string[]): GeneratedDocsPage | null {
  if (!slug || slug[0] !== "blocks" || slug.length !== 2) {
    return null
  }

  const identifier = slug[1]
  const category = getBlockCategory(identifier)

  if (category) {
    const categoryBlocks = getBlocksByCategory(category.id)

    return {
      title: category.title,
      description: category.description,
      toc: createToc([
        ["overview", "Overview"],
        ["installation", "Installation"],
        ["blocks", "Blocks"],
        ["usage", "How to use these blocks"]
      ]),
      content: (
        <BlockCategoryDocs categoryId={category.id} blocks={categoryBlocks} />
      )
    }
  }

  const block = getBlock(identifier)

  if (!block) {
    return null
  }

  return {
    title: block.title,
    description: block.description,
    toc: createToc([
      ["overview", "Overview"],
      ["installation", "Installation"],
      ["preview", "Preview"],
      ["usage", "Usage"],
      ["variants", "Variants"],
      ["files", "Files"]
    ]),
    content: <GeneratedBlockDocs block={block} />
  }
}

function createToc(items: Array<[string, string]>): TOCItemType[] {
  return items.map(([id, title]) => ({
    title,
    url: `#${id}`,
    depth: 2
  }))
}

function CodeSnippet({ children }: { children: string }) {
  return (
    <pre className="bg-code text-code-foreground my-6 overflow-x-auto rounded-lg border p-4 text-sm">
      <code className="bg-transparent p-0">{children}</code>
    </pre>
  )
}

function BlockCategoryDocs({
  blocks: categoryBlocks,
  categoryId
}: {
  blocks: Block[]
  categoryId: string
}) {
  const category = getBlockCategory(categoryId)

  if (!category) {
    return null
  }

  return (
    <>
      <h2 id="overview">Overview</h2>
      <p>
        {category.title} are documented here as reusable page sections, not as
        gallery shortcuts. Each block page includes a live preview, install
        command, source files, variants, and practical notes for adapting it in
        your own shadcn project.
      </p>

      <h2 id="installation">Installation</h2>
      <p>
        Install any block with the shadcn CLI. The generated registry entry
        declares the shadcn primitives, npm dependencies, and local files the
        block needs.
      </p>
      <CodeSnippet>{`npx shadcn add https://weblock.dev/r/${categoryBlocks[0]?.name ?? "block-name"}`}</CodeSnippet>

      <h2 id="blocks">Blocks</h2>
      <div className="my-6 grid gap-3">
        {categoryBlocks.map((block) => (
          <Link
            key={block.name}
            href={getBlockDocsHref(block)}
            className="group no-underline"
          >
            <div className="border-border hover:bg-accent/50 flex items-start justify-between gap-4 rounded-lg border p-4 transition-colors">
              <div className="min-w-0">
                <h3 className="mt-0 text-base font-medium group-hover:underline">
                  {block.title}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm leading-6">
                  {block.description}
                </p>
              </div>
              <Badge variant="secondary" className="mt-0.5 shrink-0">
                {block.variants.length}{" "}
                {block.variants.length === 1 ? "variant" : "variants"}
              </Badge>
            </div>
          </Link>
        ))}
      </div>

      {categoryBlocks.map((block) => (
        <section key={block.name} className="mt-12">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 id={block.name} className="mt-0">
                {block.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-sm">
                {block.description}
              </p>
            </div>
            <Button asChild variant="secondary" size="sm" className="shrink-0">
              <Link href={getBlockDocsHref(block)}>
                Docs <ExternalLink />
              </Link>
            </Button>
          </div>
          <DocsBlockPreview name={block.name} />
        </section>
      ))}

      <h2 id="usage">How to use these blocks</h2>
      <p>
        Pick the block closest to the section you need, install it, then edit
        the copied source directly. weblock blocks are intentionally plain
        React components, so changing copy, buttons, layout density, or variants
        should feel like editing your own app code.
      </p>
    </>
  )
}

function GeneratedBlockDocs({ block }: { block: Block }) {
  const componentName = getComponentName(block)
  const importPath = block.files[0]
    ?.replace(/^components\//, "@/components/")
    .replace(/\.tsx$/, "")
  const shadcnDependencies = block.registryDependencies.length
    ? block.registryDependencies.join(" ")
    : "none"

  return (
    <>
      <h2 id="overview">Overview</h2>
      <p>
        {block.title} is a production-ready section for shadcn projects. Use it
        as a starting point, then edit the copied source so the content,
        spacing, and calls to action match the page you are building.
      </p>

      <h2 id="installation">Installation</h2>
      <p>Install this block with the shadcn CLI:</p>
      <CodeSnippet>{`npx shadcn add https://weblock.dev/r/${block.name}`}</CodeSnippet>

      {block.registryDependencies.length ? (
        <>
          <p>Manual installs need these shadcn primitives:</p>
          <CodeSnippet>{`npx shadcn add ${shadcnDependencies}`}</CodeSnippet>
        </>
      ) : null}

      <h2 id="preview">Preview</h2>
      <DocsBlockPreview name={block.name} />

      <h2 id="usage">Usage</h2>
      <CodeSnippet>{`import ${componentName} from "${importPath}"

export default function Page() {
  return <${componentName} />
}`}</CodeSnippet>

      <h2 id="variants">Variants</h2>
      <p>
        This block currently includes{" "}
        {block.variants.length === 1
          ? "one variant"
          : `${block.variants.length} variants`}
        .
      </p>
      <ul>
        {block.variants.map((variant) => (
          <li key={variant.name}>
            <code>{variant.name}</code> - {variant.label}
          </li>
        ))}
      </ul>

      <h2 id="files">Files</h2>
      <ul>
        {block.files.map((file) => (
          <li key={file}>
            <code>{file}</code>
          </li>
        ))}
      </ul>
    </>
  )
}
