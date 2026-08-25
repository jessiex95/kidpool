import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#17160f",
          borderRadius: 14,
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            fontSize: 34,
            fontWeight: 600,
            fontStyle: "italic",
            color: "#ea6a3f",
            fontFamily: "Georgia, serif",
          }}
        >
          AI
          <div
            style={{
              position: "absolute",
              left: -4,
              top: "52%",
              width: 46,
              height: 3,
              background: "#ea6a3f",
              transform: "rotate(-8deg)",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
