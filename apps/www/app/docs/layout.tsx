import { SiteHeader } from "@/components/site/site-header"
import { SiteSidebar } from "@/components/site/site-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import type { CSSProperties, ReactNode } from "react"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="container-wrapper flex flex-1 flex-col px-2">
        <SidebarProvider
          className="3xl:fixed:container 3xl:fixed:px-3 min-h-min flex-1 items-start px-0 [--top-spacing:0] lg:grid lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)] lg:[--top-spacing:calc(var(--spacing)*4)]"
          style={
            {
              "--sidebar-width": "calc(var(--spacing) * 72)"
            } as CSSProperties
          }
        >
          <SiteSidebar />
          <div className="h-full w-full">{children}</div>
        </SidebarProvider>
      </div>
    </>
  )
}
