import { ImageResponse } from "next/og";
import { profile } from "@/config/site";
export const alt = `Evandher OS — Software engineering for the real world. ${profile.name}, ${profile.location}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#0C0D10",
        color: "#E8EAF0",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "75px",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#9CA3AF",
        }}
      >
        <span>ea_ / evandher os</span>
        <span>
          {profile.role.toUpperCase()} · {profile.location.toUpperCase()}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          letterSpacing: "-4px",
          lineHeight: 1.1,
        }}
      >
        <span>I engineer software</span>
        <span style={{ color: "#8B9DBF" }}>for the real world.</span>
      </div>
      <div
        style={{
          fontSize: 24,
          color: "#9CA3AF",
          display: "flex",
          borderTop: "1px solid #292D35",
          paddingTop: 24,
        }}
      >
        {profile.name.toUpperCase()} · SOFTWARE / SYSTEMS / CURIOSITY
      </div>
    </div>,
    size,
  );
}
