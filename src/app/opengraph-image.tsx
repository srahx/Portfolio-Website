import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/portfolio";

export const alt = `${personalInfo.name} — Software Engineer Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "black",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(59,130,246,0.3), transparent 50%), radial-gradient(circle at 75% 75%, rgba(139,92,246,0.25), transparent 50%)",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "white",
            marginBottom: 16,
          }}
        >
          {personalInfo.name}
        </div>
        <div
          style={{
            fontSize: 32,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          {personalInfo.headline}
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 24,
            background: "linear-gradient(90deg, #60a5fa, #a78bfa, #22d3ee)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {personalInfo.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
