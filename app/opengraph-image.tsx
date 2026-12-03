import { ImageResponse } from "next/og";
import {
  CV_CONTACT,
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
          background: "linear-gradient(135deg, #04060d 0%, #0a0f1a 45%, #0c1220 100%)",
          color: "#eef6fc",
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
            color: "#00e5ff",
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
            background: "linear-gradient(90deg, #00e5ff, #00ffaa)",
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
            color: "#7a8fa8",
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
            color: "#00ffaa",
          }}
        >
          <span>{CV_CONTACT.portfolio.host}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
