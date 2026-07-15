import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Anish Baniya — Senior .NET Backend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#07100f", color: "#eaf3ef", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#78e7ba", letterSpacing: 3 }}>AB <span style={{ width: 7, height: 7, borderRadius: 99, background: "#78e7ba" }} /></div>
      <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 72, letterSpacing: -4, fontWeight: 650 }}>Anish Baniya</div><div style={{ fontSize: 32, color: "#9eafa8", marginTop: 16 }}>Senior .NET Backend Engineer</div></div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#78e7ba", fontSize: 20 }}><span>C# · .NET · SQL Server · Azure</span><span>Kathmandu, Nepal</span></div>
    </div>,
    size,
  );
}
