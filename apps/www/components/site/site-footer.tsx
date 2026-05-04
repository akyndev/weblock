import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-grid border-t">
      <div className="container-wrapper">
        <div className="text-muted-foreground container flex min-h-(--footer-height) items-center justify-center px-6 py-6 text-center text-sm">
          Built by&nbsp;
          <Link
            href="/"
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            weblock
          </Link>
          . The source code is available on&nbsp;
          <Link
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            GitHub
          </Link>
          .
        </div>
      </div>
    </footer>
  )
}
