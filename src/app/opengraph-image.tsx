import { ImageResponse } from "next/og";

export const alt = "Math Planet - 把数学思维变成一场星际游戏";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 48%, #fff7ed 100%)",
          color: "#020617",
          padding: 72,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontWeight: 900, letterSpacing: 6, color: "#0369a1" }}>
          <span>MATH PLANET</span>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: "#f97316" }} />
          <span>AIMAKE UNIVERSE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ fontSize: 88, lineHeight: 0.98, fontWeight: 900, letterSpacing: -5, maxWidth: 900 }}>
            把数学思维变成一场星际游戏
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, color: "#475569", maxWidth: 860 }}>
            数感、运算、空间、逻辑和生活数学，无广告、免登录、低压力练习。
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 26, fontWeight: 800, color: "#0f172a" }}>
          <span style={{ padding: "14px 22px", borderRadius: 24, background: "#e0f2fe" }}>Make 10</span>
          <span style={{ padding: "14px 22px", borderRadius: 24, background: "#dcfce7" }}>Life Market</span>
          <span style={{ padding: "14px 22px", borderRadius: 24, background: "#fef3c7" }}>Logic & Geometry</span>
        </div>
      </div>
    ),
    size,
  );
}
