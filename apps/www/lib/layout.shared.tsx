import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { LayoutTemplate } from "lucide-react"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold">
          <span className="border-border flex size-6 items-center justify-center rounded-md border">
            <LayoutTemplate className="size-4" aria-hidden="true" />
          </span>
          weblock
        </span>
      ),
      url: "/"
    },
    links: [
      {
        text: "Docs",
        url: "/docs/introduction"
      },
      {
        text: "Blocks",
        url: "/blocks"
      }
    ],
    githubUrl: "https://github.com"
  }
}
