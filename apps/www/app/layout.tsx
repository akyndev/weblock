import { LayoutProvider } from "@/hooks/use-layout"
import { RootProvider } from "fumadocs-ui/provider/next"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import type { ReactNode } from "react"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "weblock | Beautiful sections for the web",
  description:
    "Copy-paste page sections built on shadcn/ui. Dark mode and RTL ready.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png"
  }
}

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  const layoutScript = `
    try {
      var layout = localStorage.getItem("layout");
      if (layout === "fixed" || layout === "full") {
        document.documentElement.classList.add("layout-" + layout);
      } else {
        document.documentElement.classList.add("layout-full");
      }
    } catch (_) {
      document.documentElement.classList.add("layout-full");
    }
  `

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: layoutScript }} />
      </head>
      <body className="group/body bg-background text-foreground min-h-svh overscroll-none antialiased [--footer-height:--spacing(14)] [--header-height:--spacing(14)] xl:[--footer-height:--spacing(24)]">
        <RootProvider
          search={{
            enabled: false
          }}
        >
          <LayoutProvider>{children}</LayoutProvider>
        </RootProvider>
      </body>
    </html>
  )
}
