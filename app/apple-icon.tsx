import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#1D4635",
        borderRadius: "34px",
        border: "6px solid #F6F3EC",
        color: "#F6F3EC",
        fontSize: "108px",
        fontWeight: 700,
        letterSpacing: "-0.04em",
        fontFamily: "Georgia, serif",
      }}
    >
      <span>A</span>
      <span style={{ color: "#E3825B", marginLeft: "4px" }}>.</span>
    </div>,
    {
      ...size,
    }
  );
}
