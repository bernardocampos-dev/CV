import { ImageResponse } from "next/og";
import { profileData } from "@/data/profile";

export const alt = profileData.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0C",
          color: "#F3F1EA",
          padding: "64px 72px",
          border: "1px solid rgba(243,241,234,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#8A8880",
          }}
        >
          <span>PORTAFOLIO // ARQUITECTURA DE SOFTWARE</span>
          <span style={{ color: "#C8FF2E" }}>GUADALAJARA, MÉXICO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 600,
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
            }}
          >
            BERNARDO
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 600,
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
              paddingLeft: "96px",
            }}
          >
            <span>CAMPOS</span>
            <span style={{ color: "#C8FF2E" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(243,241,234,0.16)",
            paddingTop: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontSize: 22,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <span>FULL STACK DEVELOPER</span>
            <span style={{ color: "#C8FF2E" }}>
              AI INTEGRATION / CYBERSECURITY
            </span>
          </div>
          <div style={{ fontSize: 22, color: "#B7B5AD" }}>
            Building digital products. Engineering intelligent systems.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
