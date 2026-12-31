import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Paul-Bunge Balance — Interactive HSC Chemistry Virtual Lab";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#f8fafc",
          background: "linear-gradient(135deg, #071827 0%, #102e45 55%, #0b766e 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#9ee9dc", fontSize: 24, letterSpacing: 3 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#5eead4" }} />
          INTERACTIVE CHEMISTRY LAB
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 800, maxWidth: 1000 }}>
            Paul-Bunge Balance
          </div>
          <div style={{ fontSize: 34, color: "#c8dbe7" }}>
            Learn it. Move it. Calculate it.
          </div>
          <div style={{ fontSize: 26, color: "#a9c3d1" }}>
            HSC Chemistry • English + বাংলা • Virtual Lab
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#c7f9ee" }}>
          <span>Interactive instrument · Guided experiments · Practice</span>
          <span>FREE LEARNING TOOL</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
