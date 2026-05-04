import { codeToHtml } from "shiki"
import type { ShikiTransformer } from "shiki"

const transformers = [
  {
    pre(node) {
      node.properties.class =
        "no-scrollbar min-w-0 overflow-x-auto overflow-y-auto overscroll-x-contain overscroll-y-auto px-4 py-3.5 outline-none has-[[data-highlighted-line]]:px-0 has-[[data-line-numbers]]:px-0 has-[[data-slot=tabs]]:p-0 !bg-transparent"
    },
    code(node) {
      node.properties["data-line-numbers"] = ""
    },
    line(node) {
      node.properties["data-line"] = ""
    }
  }
] satisfies ShikiTransformer[]

export async function highlightCode(code: string, lang = "tsx") {
  return codeToHtml(code, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark"
    },
    transformers
  })
}

interface CodeBlockProps {
  code: string
  lang?: string
}

export async function CodeBlock({ code, lang = "tsx" }: CodeBlockProps) {
  const html = await highlightCode(code, lang)

  return (
    <div
      className="[&>pre]:border-border [&_pre]:bg-muted [&_code]:font-mono [&>pre]:overflow-x-auto [&>pre]:rounded-lg [&>pre]:border [&>pre]:p-4"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
