import { ImageResponse } from "next/og";

export const alt = "Ivan Christian L. Salinas — Full-stack developer: web, data and IoT. Laravel, Next.js, PostgreSQL.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the home page: pale green, the name set huge, green accents.
export function renderShareImage() {
  return new ImageResponse(
    (
      <div style={{ background: "#dcebe2", color: "#10231c", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", padding: "56px 64px", width: "100%" }}>
        <div style={{ alignItems: "center", display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
            <div style={{ alignItems: "center", background: "#10231c", borderRadius: 12, color: "#fff", display: "flex", fontSize: 30, fontWeight: 700, height: 56, justifyContent: "center", width: 56 }}>I<span style={{ color: "#f2b53a" }}>S</span></div>
            <span>Ivan Christian L. Salinas</span>
          </div>
          <span style={{ color: "#40524a" }}>Open to remote full-stack roles</span>
        </div>
        <div style={{ display: "flex", fontSize: 340, fontWeight: 700, letterSpacing: -22, lineHeight: 0.85 }}>Salinas</div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 32, fontSize: 26 }}>
          <span>Full-stack developer · Web, data &amp; IoT</span>
          <span style={{ color: "#0b7a55" }}>Laravel · Next.js · PostgreSQL</span>
        </div>
      </div>
    ),
    size,
  );
}

export default function Image() {
  return renderShareImage();
}
