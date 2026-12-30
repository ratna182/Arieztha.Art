import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/business";

export const ogSize = { width: 1200, height: 630 };

export const ogContentType = "image/png";

export function ogImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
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
          background:
            "linear-gradient(135deg, #0b1729 0%, #142742 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 32,
              background: "#dfb18f",
              color: "#0b1729",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>
              {BUSINESS.name}
            </span>
            <span style={{ fontSize: 20, color: "#eecbb5" }}>
              Percetakan Yasin · Bekasi
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#dca488",
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </span>
          <span
            style={{
              marginTop: 18,
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 700,
              maxWidth: 980,
            }}
          >
            {title}
          </span>
          <span
            style={{
              marginTop: 20,
              fontSize: 28,
              color: "#f7f2ed",
              maxWidth: 900,
            }}
          >
            {subtitle}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#f7f2ed",
          }}
        >
          <span>{`${BUSINESS.street}, ${BUSINESS.city}`}</span>
          <span>Buka {BUSINESS.hoursShort}</span>
        </div>
      </div>
    ),
    {
      width: ogSize.width,
      height: ogSize.height,
    },
  );
}
