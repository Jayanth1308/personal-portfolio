import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #0c1219 0%, #080d14 100%)",
          border: "2px solid #00b4d8",
          color: "#00b4d8",
          fontSize: 13,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        JG
      </div>
    ),
    { ...size },
  );
}
