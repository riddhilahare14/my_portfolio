import { ImageResponse } from "next/og";
import { profile } from "@content/profile/profile";

export const alt = `${profile.name} Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#CDDFFF,#EEF5FF)", color: "#0F2A6B" }}>
        <div style={{ fontSize: 30, fontWeight: 600 }}>{`${profile.role}, ${profile.location}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>portfolio</div>
          <div style={{ fontSize: 64, color: "#1B3F9B", marginTop: 12 }}>{profile.name}</div>
        </div>
        <div style={{ fontSize: 30 }}>{profile.heroTitle}</div>
      </div>
    ),
    size
  );
}
