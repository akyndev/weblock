"use client"

import { Button } from "@/components/ui/button"
import { useLayout } from "@/hooks/use-layout"
import { cn } from "@/lib/utils"
import { GalleryHorizontal } from "lucide-react"

export function SiteConfig({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { layout, setLayout } = useLayout()

  return (
    <Button
      variant="ghost"
      size="icon"
      title="Toggle layout"
      aria-label="Toggle layout"
      onClick={() => setLayout(layout === "fixed" ? "full" : "fixed")}
      className={cn("size-8", className)}
      {...props}
    >
      <GalleryHorizontal className="size-4" aria-hidden="true" />
    </Button>
  )
}
