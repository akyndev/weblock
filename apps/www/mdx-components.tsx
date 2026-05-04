import { DocsBlockPreview } from "@/components/site/docs-block-preview"
import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import type { ReactNode } from "react"

function Steps({ children }: { children: ReactNode }) {
  return <div className="my-6 grid gap-3">{children}</div>
}

function Step({ children }: { children: ReactNode }) {
  return (
    <div className="border-border text-muted-foreground border-s ps-4 text-sm">
      {children}
    </div>
  )
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    BlockPreview: DocsBlockPreview,
    Step,
    Steps,
    ...components
  }
}

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return getMDXComponents(components)
}
