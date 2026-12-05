import { ImageResponse } from "next/og";

export const alt = "ERP Biz Apps: Business Central and Salesforce, in balance.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* ImageResponse cannot read CSS variables; these hex values mirror the tokens in
   app/globals.css (--brand-800, --brand-200, --canvas, --mark, --brand-600). */
const C = { bg: "#0a3b25", rule: "#104f32", sub: "#b6e7c9", canvas: "#f6faf8", mark: "#f0ee67", tile: "#15633f" };

export default function Image() {
  const bar = (top: number, width: number, height: number, color: string, opacity = 1) => (
    <div style={{ position: "absolute", left: 16, top, width, height, background: color, opacity, borderRadius: 2 }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: C.bg,
          position: "relative",
          color: C.canvas,
        }}
      >
        {/* Ruled ledger lines */}
        {Array.from({ length: 13 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 47 + i * 48, height: 1, background: C.rule }} />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, background: C.tile, borderRadius: 12, position: "relative", display: "flex" }}>
            {bar(17, 40, 6, C.canvas)}
            {bar(29, 24, 6, C.canvas, 0.72)}
            {bar(44, 40, 4.5, C.mark)}
            {bar(53, 40, 4.5, C.mark)}
          </div>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -0.5 }}>ERP Biz Apps</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 920, display: "flex", flexWrap: "wrap" }}>
            <span>Business Central and Salesforce,&nbsp;</span>
            <span style={{ background: C.mark, color: C.bg, padding: "0 10px" }}>in balance.</span>
          </div>
          <div style={{ fontSize: 28, color: C.sub, marginTop: 28 }}>
            Implementation, integration and Business Central apps · erpbizapps.com
          </div>
        </div>
      </div>
    ),
    size
  );
}
