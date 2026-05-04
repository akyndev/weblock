import { ImageResponse } from "next/og"

export const runtime = "edge"
export const metadata = {
  twitter: {
    card: "summary_large_image"
  }
}
export const alt = "weblock — UI Sections & Blocks"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090b",
        fontFamily: "sans-serif",
        position: "relative"
      }}
    >
      {/* Subtle grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      {/* Fade vignette over grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, #09090b 100%)"
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          zIndex: 1
        }}
      >
        {/* Logo mark — 3 blocks */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginBottom: "40px"
          }}
        >
          {/* Top block */}
          <div
            style={{
              width: "180px",
              height: "54px",
              backgroundColor: "#ffffff",
              borderRadius: "12px"
            }}
          />
          {/* Bottom row */}
          <div style={{ display: "flex", gap: "10px" }}>
            {/* Bottom-left — wider */}
            <div
              style={{
                width: "114px",
                height: "40px",
                backgroundColor: "#ffffff",
                borderRadius: "12px"
              }}
            />
            {/* Bottom-right — narrower */}
            <div
              style={{
                width: "56px",
                height: "40px",
                backgroundColor: "#ffffff",
                borderRadius: "12px"
              }}
            />
          </div>
        </div>

        {/* Wordmark */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: 600,
            color: "#ffffff",
            letterSpacing: "-2px",
            lineHeight: 1
          }}
        >
          weblock
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "24px",
            fontWeight: 400,
            color: "#71717a",
            marginTop: "16px",
            letterSpacing: "0px"
          }}
        >
          Beautiful sections built on shadcn/ui
        </div>

        {/* Pills row */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "36px"
          }}
        >
          {[
            "Open Source",
            "Free Forever",
            "Dark Mode Ready",
            "RTL Support"
          ].map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#a1a1aa",
                backgroundColor: "#18181b",
                border: "1px solid #27272a",
                borderRadius: "999px",
                padding: "6px 16px"
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      ...size
    }
  )
}
