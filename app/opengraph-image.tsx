import { ImageResponse } from "next/og";
import { SITE } from "@/lib/content";

export const alt = `${SITE.name} — Developer & Builder`;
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
          padding: "80px",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(ellipse at top left, rgba(59,130,246,0.22), transparent 55%), radial-gradient(ellipse at bottom right, rgba(139,92,246,0.18), transparent 60%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
              color: "#0a0a0a",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 600,
            }}
          >
            J
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a3a3a3" }}>
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              color: "#60a5fa",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 40,
                height: 2,
                background: "linear-gradient(to right, #60a5fa, transparent)",
              }}
            />
            Portfolio
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 144,
              fontWeight: 600,
              letterSpacing: -5,
              lineHeight: 1,
            }}
          >
            {SITE.name}.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#a3a3a3",
              maxWidth: 900,
              lineHeight: 1.3,
            }}
          >
            {SITE.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#737373",
          }}
        >
          <div style={{ display: "flex" }}>{SITE.fullName}</div>
          <div style={{ display: "flex" }}>{SITE.availability.label}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
