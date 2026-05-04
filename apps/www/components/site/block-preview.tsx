"use client"

import { CopyButton } from "@/components/site/copy-button"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
    ChevronRight,
    File,
    Folder,
    Maximize,
    Monitor,
    RefreshCw,
    Smartphone,
    Tablet,
    Terminal
} from "lucide-react"
import Link from "next/link"
import type { PointerEvent as ReactPointerEvent } from "react"
import { useMemo, useRef, useState } from "react"

interface BlockPreviewProps {
  name: string
  title: string
  description: string
  code: string
  highlightedCode: string
  files: string[]
  variants: Array<{
    name: string
    label: string
  }>
}

type FileTreeNode = {
  name: string
  path: string
  children: FileTreeNode[]
}

function createFileTree(files: string[]) {
  const root: FileTreeNode[] = []

  for (const file of files) {
    const parts = file.split("/")
    let level = root
    let currentPath = ""

    for (const part of parts) {
      currentPath = currentPath ? `${currentPath}/${part}` : part
      let node = level.find((item) => item.name === part)

      if (!node) {
        node = {
          name: part,
          path: currentPath,
          children: []
        }
        level.push(node)
      }

      level = node.children
    }
  }

  return root
}

function FileTree({
  nodes,
  activeFile,
  onSelect,
  depth = 1
}: {
  nodes: FileTreeNode[]
  activeFile: string
  onSelect: (file: string) => void
  depth?: number
}) {
  return (
    <div className="grid gap-1.5">
      {nodes.map((node) => {
        const isFile = node.children.length === 0
        const Icon = isFile ? File : Folder

        return (
          <div key={node.path}>
            <button
              type="button"
              onClick={() => isFile && onSelect(node.path)}
              data-active={activeFile === node.path}
              className="text-code-foreground/80 hover:bg-muted-foreground/15 focus:bg-muted-foreground/15 data-[active=true]:bg-muted-foreground/15 data-[active=true]:text-code-foreground flex h-8 w-full items-center gap-2 rounded-none text-start text-sm whitespace-nowrap transition-colors"
              style={{
                paddingInlineStart: `${depth * (depth === 1 ? 1 : 1.2)}rem`
              }}
            >
              {isFile ? (
                <ChevronRight className="invisible size-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="size-4" aria-hidden="true" />
              )}
              <Icon className="size-4" aria-hidden="true" />
              {node.name}
            </button>
            {node.children.length > 0 ? (
              <FileTree
                nodes={node.children}
                activeFile={activeFile}
                onSelect={onSelect}
                depth={depth + 1}
              />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export function BlockPreview({
  code,
  description,
  files,
  highlightedCode,
  name,
  title,
  variants
}: BlockPreviewProps) {
  const [view, setView] = useState<"preview" | "code">("preview")
  const [activeVariant, setActiveVariant] = useState(
    variants[0]?.name ?? "centered"
  )
  const [activeFile, setActiveFile] = useState(files[0] ?? "")
  const [previewSize, setPreviewSize] = useState(100)
  const [previewKey, setPreviewKey] = useState(0)
  const previewTrackRef = useRef<HTMLDivElement | null>(null)
  const command = `npx shadcn add https://weblock.dev/r/${name}`
  const previewHref = `/view/${name}?variant=${activeVariant}`
  const fileTree = useMemo(() => createFileTree(files), [files])

  function handleResizeStart(event: ReactPointerEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    const track = previewTrackRef.current

    if (!track) {
      return
    }

    const rect = track.getBoundingClientRect()
    const startX = event.clientX
    const startSize = previewSize

    function handlePointerMove(moveEvent: PointerEvent) {
      const delta = moveEvent.clientX - startX
      const nextSize = startSize + (delta / rect.width) * 100
      setPreviewSize(Math.min(100, Math.max(30, nextSize)))
    }

    function handlePointerUp() {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerup", handlePointerUp)
    }

    window.addEventListener("pointermove", handlePointerMove)
    window.addEventListener("pointerup", handlePointerUp)
  }

  return (
    <section
      id={name}
      data-view={view}
      className="group/block-view-wrapper flex min-w-0 scroll-mt-24 flex-col-reverse items-stretch gap-4 overflow-hidden md:flex-col"
      style={{ "--height": "780px" } as React.CSSProperties}
    >
      <div className="hidden w-full items-center gap-2 ps-2 md:pe-6 lg:flex">
        <div className="flex flex-col gap-1.5">
          <div className="bg-muted text-muted-foreground grid h-8 grid-cols-2 items-center rounded-lg p-1">
            {(["preview", "code"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setView(tab)}
                data-active={view === tab}
                className="data-[active=true]:bg-background data-[active=true]:text-foreground inline-flex h-6 items-center justify-center rounded-sm px-2 text-xs font-medium capitalize transition-colors data-[active=true]:shadow-sm"
              >
                {tab}
              </button>
            ))}
          </div>

          {variants.length > 1 ? (
            <div className="flex items-center gap-1">
              {variants.map((variant) => (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => {
                    setView("preview")
                    setActiveVariant(variant.name)
                  }}
                  data-active={activeVariant === variant.name}
                  className="text-muted-foreground hover:text-foreground data-[active=true]:text-foreground h-5 rounded-sm px-2 text-xs font-medium transition-colors"
                >
                  {variant.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <Separator orientation="vertical" className="mx-2 h-4!" />

        <a
          href={`#${name}`}
          className="flex-1 text-center text-sm font-medium underline-offset-2 hover:underline md:flex-auto md:text-start"
        >
          {description.replace(/\.$/, "")}
        </a>

        <div className="ms-auto flex items-center gap-2">
          <div className="flex h-8 items-center gap-1.5 rounded-md border p-0.75 shadow-none">
            {[
              { value: 100, label: "Desktop", icon: Monitor },
              { value: 60, label: "Tablet", icon: Tablet },
              { value: 30, label: "Mobile", icon: Smartphone }
            ].map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.value}
                  type="button"
                  title={item.label}
                  aria-label={item.label}
                  data-active={Math.round(previewSize) === item.value}
                  onClick={() => {
                    setView("preview")
                    setPreviewSize(item.value)
                  }}
                  className={cn(
                    "text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-6 items-center justify-center rounded-sm transition-colors",
                    "data-[active=true]:bg-muted data-[active=true]:text-foreground"
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </button>
              )
            })}
            <Separator orientation="vertical" className="h-4!" />
            <Button
              size="icon"
              variant="ghost"
              className="size-6 rounded-sm p-0"
              asChild
              title="Open in New Tab"
            >
              <Link href={previewHref} target="_blank">
                <span className="sr-only">Open in New Tab</span>
                <Maximize />
              </Link>
            </Button>
            <Separator orientation="vertical" className="h-4!" />
            <Button
              size="icon"
              variant="ghost"
              className="size-6 rounded-sm p-0"
              title="Refresh Preview"
              onClick={() => {
                setView("preview")
                setPreviewKey((key) => key + 1)
              }}
            >
              <RefreshCw />
              <span className="sr-only">Refresh Preview</span>
            </Button>
          </div>

          <Separator orientation="vertical" className="mx-1 h-4!" />

          <div className="bg-background inline-flex h-8 w-fit items-center gap-1 rounded-md border px-2 text-sm font-medium shadow-none">
            <Terminal className="size-4" aria-hidden="true" />
            <code className="max-w-80 truncate font-mono text-xs">
              {command}
            </code>
            <CopyButton value={command} className="-me-1 size-7" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 lg:hidden">
        <div className="flex items-center gap-2 px-2">
          <div className="line-clamp-1 text-sm font-medium">{description}</div>
          <div className="text-muted-foreground ms-auto shrink-0 font-mono text-xs">
            {name}
          </div>
        </div>
        <div className="bg-background overflow-hidden rounded-xl border">
          <iframe
            key={`${previewHref}-${previewKey}-mobile`}
            title={`${title} preview`}
            src={previewHref}
            className="bg-background h-130 w-full"
          />
        </div>
      </div>

      <div className="hidden group-data-[view=code]/block-view-wrapper:hidden md:h-(--height) lg:flex">
        <div className="relative grid h-full w-full gap-4">
          <div className="absolute inset-0 inset-e-4 rounded-xl bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] bg-size-[20px_20px] dark:bg-[radial-gradient(#404040_1px,transparent_1px)]" />
          <div
            ref={previewTrackRef}
            className="after:border-border/50 after:bg-surface/50 relative z-10 flex h-full after:absolute after:inset-0 after:inset-e-3 after:z-0 after:rounded-xl after:border"
          >
            <div
              className="border-border bg-background relative z-10 h-full min-w-0 shrink-0 overflow-hidden rounded-xl border shadow-sm"
              style={{
                width:
                  previewSize === 100
                    ? "calc(100% - 0.75rem)"
                    : `${previewSize}%`
              }}
            >
              <iframe
                key={`${previewHref}-${previewKey}`}
                title={`${title} preview`}
                src={previewHref}
                loading="lazy"
                className="bg-background relative z-20 block h-full w-full border-0"
              />
            </div>
            <button
              type="button"
              aria-label="Resize preview"
              title="Resize preview"
              onPointerDown={handleResizeStart}
              className="after:bg-border relative z-20 hidden w-3 shrink-0 cursor-ew-resize bg-transparent p-0 after:absolute after:inset-e-0 after:top-1/2 after:h-8 after:w-1.5 after:-translate-x-px after:-translate-y-1/2 after:rounded-full after:transition-all after:hover:h-10 lg:block"
            />
            <div className="relative z-10 min-w-0 flex-1" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="bg-code text-code-foreground me-3.5 hidden overflow-hidden rounded-xl border group-data-[view=code]/block-view-wrapper:flex md:h-(--height)">
        <aside className="bg-code hidden w-72 shrink-0 border-e md:block">
          <div className="text-code-foreground flex h-12 items-center border-b px-4 text-sm font-medium">
            Files
          </div>
          <div className="no-scrollbar h-[calc(var(--height)-3rem)] overflow-y-auto py-2">
            <FileTree
              nodes={fileTree}
              activeFile={activeFile}
              onSelect={setActiveFile}
            />
          </div>
        </aside>

        <figure
          data-rehype-pretty-code-figure=""
          className="bg-code mx-0 mt-0 flex min-w-0 flex-1 flex-col rounded-xl border-none"
        >
          <figcaption className="text-code-foreground [&_svg]:text-code-foreground flex h-12 shrink-0 items-center gap-2 border-b px-4 py-2 text-sm [&_svg]:size-4 [&_svg]:opacity-70">
            <File className="size-4" aria-hidden="true" />
            <span className="min-w-0 truncate">{activeFile}</span>
            <div className="ms-auto flex items-center gap-2">
              <CopyButton value={code} className="size-7" />
            </div>
          </figcaption>
          <div
            key={activeFile}
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
            className="no-scrollbar min-h-0 flex-1 overflow-y-auto [&_.shiki]:bg-transparent! [&_code]:font-mono [&_code]:text-sm [&_pre]:m-0 [&_pre]:min-h-full [&_pre]:bg-transparent!"
          />
        </figure>
      </div>
    </section>
  )
}
