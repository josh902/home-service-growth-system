import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site.config";

export const alt = `${siteConfig.businessName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          padding: 96,
          // Satori renders outside the page — it can't read CSS custom properties or
          // OKLCH tokens from globals.css, so the brand palette is approximated in hex here.
          backgroundColor: "#16283a",
          color: "#f4f1ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#e3a766" }}>
          {siteConfig.serviceArea.cities[0]} · Licensed &amp; Insured
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 920 }}>
          {siteConfig.businessName}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#cbd5df", maxWidth: 760 }}>{siteConfig.tagline}</div>
      </div>
    ),
    { ...size },
  );
}
