import { ImageResponse } from "next/og";
import { SITE_DOMAIN, siteConfig } from "@/lib/utils";

export const alt = "Abudan — Full-Stack Web & Mobile Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#F6F3EC",
        color: "#16211B",
        padding: "64px 72px",
        border: "12px solid #FFFDF9",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "20px",
          letterSpacing: "0.08em",
          color: "#B84E27",
          textTransform: "uppercase",
        }}
      >
        <span>PORTFOLIO · JAKARTA, INDONESIA</span>
        <span style={{ color: "#1F6E4A" }}>OPEN FOR FULL-TIME &amp; FREELANCE</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "68px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            color: "#16211B",
          }}
        >
          {`${siteConfig.name} — Full-Stack Web & Mobile Engineer.`}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "26px",
            color: "#4A564E",
            maxWidth: "920px",
            lineHeight: 1.45,
          }}
        >
          {"React, TypeScript, Laravel & Flutter · Automated Testing, CI/CD & AI-Assisted Engineering."}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #DDD6C8",
          paddingTop: "24px",
          fontSize: "20px",
          color: "#616D65",
        }}
      >
        <span>IEEE YESIST12 Grand Finalist · 94/94 Flutter Tests · Published npm CLI</span>
        <span style={{ color: "#1D4635", fontWeight: 600 }}>{SITE_DOMAIN}</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
