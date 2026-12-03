import { ImageResponse } from "next/og";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { CV_CONTACT, CV_NAME } from "@/lib/cv-content";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const title = study?.title ?? "Case study";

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
        <div style={{ display: "flex", fontSize: 20, color: "#00ffaa", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>
          {`Case study · ${study?.status ?? ""}`}
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginBottom: 24 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#9fb0c4", maxWidth: 1000, lineHeight: 1.35 }}>
          {study?.summary ?? ""}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
          {(study?.metrics ?? []).map((metric) => (
            <div
              key={metric.label}
              style={{ display: "flex", flexDirection: "column", border: "1px solid #1e2d3d", borderRadius: 8, padding: "14px 20px" }}
            >
              <span style={{ fontSize: 16, color: "#7a8fa8", textTransform: "uppercase", letterSpacing: "0.1em" }}>{metric.label}</span>
              <span style={{ fontSize: 30, color: "#00ffaa", fontWeight: 700 }}>{metric.value}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 22, color: "#00e5ff" }}>
          {`${CV_NAME} · ${CV_CONTACT.portfolio.host}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
