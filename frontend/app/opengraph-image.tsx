import { ImageResponse } from "next/og";

export const alt = "Hope Bridge Digital: gentle technology that helps every child be heard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#7a5af5,#2fb3ff)", color: "white" }}>
        <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.9 }}>Hope Bridge Digital</div>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>A bridge to every child&apos;s voice.</div>
        <div style={{ fontSize: 34, marginTop: 32, opacity: 0.92 }}>Calm, family-first apps for autistic children and their families</div>
      </div>
    ),
    size,
  );
}
