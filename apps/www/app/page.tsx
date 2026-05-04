import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  Code2,
  LayoutGrid,
  Moon,
  Sparkles,
  Twitter
} from "lucide-react"
import Link from "next/link"

const showcase = [
  {
    title: "Hero Centered",
    subtitle: "Above-the-fold section",
    tone: "from-orange-500/70 to-background"
  },
  {
    title: "Feature Bento",
    subtitle: "shadcn token-aware grid",
    tone: "from-violet-500/70 to-background"
  },
  {
    title: "Pricing Toggle",
    subtitle: "Billing-ready section",
    tone: "from-muted to-background"
  },
  {
    title: "Blog Grid",
    subtitle: "Content marketing layout",
    tone: "from-zinc-700 to-background"
  }
]

const tweets = [
  {
    name: "Nora Patel",
    handle: "@nora_builds",
    body: "weblock is exactly the missing layer above shadcn/ui: full page sections I can copy, paste, and own."
  },
  {
    name: "Andre Hill",
    handle: "@andre_codes",
    body: "The registry flow is clean, but the best part is still owning the source after it lands in my app."
  },
  {
    name: "Maya Chen",
    handle: "@maya_designs",
    body: "Theme tokens, dark mode, and RTL-aware layout by default. This is the section library shadcn builders need."
  },
  {
    name: "Kenji Moore",
    handle: "@kenjimoore",
    body: "I used the hero, pricing, and CTA blocks to assemble a credible product page before standup."
  },
  {
    name: "Selin Park",
    handle: "@selinui",
    body: "This feels like an open-source Tailwind UI alternative, built specifically for shadcn projects."
  },
  {
    name: "David Lin",
    handle: "@dlin",
    body: "The preview/code split makes selection easy. I can inspect the section, copy the source, and keep moving."
  },
  {
    name: "Ibrahim Cole",
    handle: "@ibrahimcole",
    body: "Finally, blocks that respect my theme instead of fighting it."
  },
  {
    name: "Rachel Kim",
    handle: "@rachelkit",
    body: "The registry command is clean, but I still love that the code stays in my app."
  },
  {
    name: "Alex Stone",
    handle: "@alexships",
    body: "The blocks have enough polish to ship, but the code stays small enough to customize without fear."
  },
  {
    name: "Tomi Ade",
    handle: "@tomiade",
    body: "This is exactly the section layer I wanted on top of shadcn/ui."
  },
  {
    name: "Elena Cruz",
    handle: "@elenacodes",
    body: "Responsive, calm, and practical. The layouts feel made for repeated real-world product work."
  },
  {
    name: "Jon Bell",
    handle: "@jonbell",
    body: "I copied a block, changed the copy, and shipped. That is the whole pitch."
  }
]

function TechIconRow() {
  return (
    <div className="text-muted-foreground mt-8 flex items-center justify-center gap-5">
      <Code2 className="size-5" aria-hidden="true" />
      <span className="font-mono text-sm font-semibold">TS</span>
      <Blocks className="size-5" aria-hidden="true" />
      <LayoutGrid className="size-5" aria-hidden="true" />
      <Moon className="size-5" aria-hidden="true" />
    </div>
  )
}

function BrowserMockup({ title }: { title: string }) {
  return (
    <div className="bg-background mx-auto w-[78%] overflow-hidden rounded-md border shadow-2xl">
      <div className="flex h-5 items-center gap-1 border-b px-2">
        <span className="bg-muted-foreground/60 size-1.5 rounded-full" />
        <span className="bg-muted-foreground/40 size-1.5 rounded-full" />
        <span className="bg-muted-foreground/30 size-1.5 rounded-full" />
        <div className="bg-muted ms-auto h-2 w-24 rounded-full" />
      </div>
      <div className="grid gap-2 p-4">
        <div className="bg-foreground mx-auto h-3 w-24 rounded-full" />
        <div className="bg-muted-foreground/50 mx-auto h-2 w-36 rounded-full" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="bg-muted h-8 rounded" />
          <div className="bg-muted h-8 rounded" />
          <div className="bg-muted h-8 rounded" />
        </div>
        <div className="bg-muted/40 mt-2 h-10 rounded border" />
      </div>
      <span className="sr-only">{title}</span>
    </div>
  )
}

export default function Home() {
  return (
    <div className="dark bg-background text-foreground min-h-svh">
      {/* <div className="border-border/20 bg-primary text-primary-foreground flex h-9 items-center justify-center px-4 text-center text-xs font-medium">
        <Link href="/blocks" className="inline-flex items-center gap-1">
          <Sparkles className="size-3" aria-hidden="true" />
          Free, open-source shadcn/ui sections for production pages
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div> */}
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-4xl bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.18),transparent_65%)]" />
          <div className="container-wrapper">
            <div className="container flex min-h-[calc(100svh-var(--header-height)-9rem)] flex-col items-center justify-center px-6 py-20 text-center md:py-28">
              <Badge
                asChild
                variant="secondary"
                className="border-border/70 bg-muted/70 h-8 gap-2 rounded-full px-3"
              >
                <Link href="/blocks">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  19 copy-paste weblock sections
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </Badge>
              <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
                Beautiful page sections for shadcn builders
              </h1>
              <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-7 text-balance">
                weblock gives you production-ready heroes, pricing tables, CTAs,
                testimonials, navbars, footers, and content layouts. Install
                with the shadcn CLI or copy the source directly.
              </p>
              <div className="mt-8 grid w-full max-w-2xl gap-3 **:data-[slot=button]:shadow-none sm:grid-cols-2">
                <Button asChild className="h-10 rounded-lg">
                  <Link href="/blocks">
                    Browse Blocks
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-background h-10 rounded-lg"
                >
                  <Link href="/docs/introduction">
                    Read the Docs
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <TechIconRow />
            </div>
          </div>
        </section>

        <section className="container-wrapper py-10 md:py-16">
          <div className="container">
            <div className="text-center">
              <h2 className="text-4xl font-semibold tracking-tight">
                Showcase
              </h2>
              <p className="text-muted-foreground mt-3 text-sm">
                Browse production-ready sections built for real SaaS, docs,
                product, and marketing pages.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {showcase.map((item) => (
                <Link key={item.title} href="/blocks" className="group">
                  <div
                    className={`flex aspect-[1.45] items-center rounded-xl border bg-linear-to-br p-6 shadow-2xl ${item.tone}`}
                  >
                    <BrowserMockup title={item.title} />
                  </div>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {item.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="container-wrapper py-12 md:py-20">
          <div className="container">
            <h2 className="text-center text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              What Builders Are Saying
            </h2>
            <div className="relative mt-10">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {tweets.map((tweet) => (
                  <article
                    key={`${tweet.name}-${tweet.handle}`}
                    className="bg-card rounded-xl border p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-muted flex size-9 items-center justify-center rounded-full border text-xs font-semibold">
                        {tweet.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-sm font-medium">
                          {tweet.name}
                          <CheckCircle2
                            className="size-3.5 text-blue-500"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {tweet.handle}
                        </div>
                      </div>
                      <Twitter
                        className="text-muted-foreground ms-auto size-4"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-sm leading-6">{tweet.body}</p>
                  </article>
                ))}
              </div>
              <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t to-transparent" />
            </div>
            <div className="mt-6 flex justify-center">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-lg"
              >
                <Link href="/blocks">Browse the Registry</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* <section className="container-wrapper py-12 md:py-20">
          <div className="container">
            <h2 className="text-center text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              Featured on YouTube
            </h2>
            <div className="mt-10 grid auto-rows-[15rem] gap-6 lg:grid-cols-3">
              {videos.map((video) => (
                <article
                  key={video.title}
                  className={`relative overflow-hidden rounded-xl border bg-linear-to-br ${video.accent} ${video.size ?? ""}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.16),transparent_55%)]" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div className="bg-background/20 h-6 rounded-t-md border" />
                    <div className="grid place-items-center">
                      <div className="bg-background/80 text-background flex size-16 items-center justify-center rounded-full shadow-2xl">
                        <Play className="ms-1 size-7 fill-current" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-semibold text-balance">
                      {video.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section> */}
      </main>
      <SiteFooter />
    </div>
  )
}
