import { ImageResponse } from "next/og";
import {
  CV_NAME,
  CV_RESUME_TITLE,
  LINKEDIN_HEADLINE,
} from "@/lib/cv-content";

export const alt = `${CV_NAME} — DevOps / SRE Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #080d14 0%, #0c1219 45%, #0a1628 100%)",
          color: "#f1f5f9",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28,
            fontSize: 18,
            color: "#00b4d8",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          DevOps / SRE Portfolio
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            marginBottom: 20,
            background: "linear-gradient(90deg, #00b4d8, #00ff9d)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {CV_NAME}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: "#e2e8f0",
            marginBottom: 24,
            maxWidth: 900,
            lineHeight: 1.3,
          }}
        >
          {CV_RESUME_TITLE}
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#94a3b8",
            maxWidth: 960,
            lineHeight: 1.4,
          }}
        >
          {LINKEDIN_HEADLINE}
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 40,
            fontSize: 20,
            color: "#00ff9d",
          }}
        >
          <span>jayanthgb.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
