import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Matthew Garcia — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{ fontSize: 20, letterSpacing: "0.28em", color: "#7788aa" }}
          >
            MATTSHIPS.COM
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              border: "1px solid rgba(119,136,170,0.45)",
              borderRadius: 999,
              padding: "9px 20px",
              fontSize: 19,
              color: "#c7cede",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#22c55e",
              }}
            />
            Open to Summer 2027 internships
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.02,
              color: "#fafafa",
            }}
          >
            Software Engineer
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.02,
              color: "#7788aa",
              whiteSpace: "nowrap",
            }}
          >
            Building AI-powered products
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 24,
              letterSpacing: "0.06em",
              color: "#a1a1a1",
            }}
          >
            Full-stack engineering / Voice AI / Agentic systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#7a7a7a",
          }}
        >
          <div>Matthew Garcia · MSWE @ UC Irvine</div>
          <div>{site.location}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
