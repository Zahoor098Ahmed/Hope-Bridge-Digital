import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Hope Bridge Digital: gentle technology that helps every child be heard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/logo-512.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56, padding: 70, background: "linear-gradient(135deg,#7a5af5,#2fb3ff)", color: "white" }}>
        <div style={{ display: "flex", background: "white", borderRadius: 48 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={420} height={420} alt="" style={{ borderRadius: 48 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Hope Bridge Digital</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, marginTop: 22 }}>A bridge to every child&apos;s voice.</div>
          <div style={{ fontSize: 30, marginTop: 28 }}>Apps, e-books and printables for autistic children and their families</div>
        </div>
      </div>
    ),
    size,
  );
}
