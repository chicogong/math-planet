import { ImageResponse } from "next/og";

export const contentType = "image/png";

export default function Icon({ searchParams }: { searchParams?: { size?: string } }) {
  const parsedSize = Number(searchParams?.size || 512);
  const size = Number.isFinite(parsedSize) && parsedSize > 0 ? parsedSize : 512;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #e0f2fe 0%, #ffffff 48%, #ffedd5 100%)",
        }}
      >
        <div
          style={{
            width: "74%",
            height: "74%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "28%",
            background: "linear-gradient(135deg, #facc15 0%, #f97316 100%)",
            border: `${Math.max(6, size * 0.025)}px solid rgba(255,255,255,0.72)`,
            boxShadow: "0 30px 80px rgba(249, 115, 22, 0.28)",
            color: "white",
            fontSize: size * 0.46,
            fontWeight: 900,
            fontFamily: "Arial, sans-serif",
            letterSpacing: -size * 0.05,
            paddingRight: size * 0.04,
          }}
        >
          M
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
