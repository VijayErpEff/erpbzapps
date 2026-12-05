import { ImageResponse } from "next/og";
import { stackLogoDataUri } from "@/lib/stack-logo";

export const alt = "ERP Biz Apps: Business Central, Salesforce and the AI inside them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* ImageResponse cannot read CSS variables; these hex values mirror the tokens in
   app/globals.css (--brand-800, --brand-200, --canvas, --mark, --brand-600). */
const C = { bg: "#0a3b25", rule: "#104f32", sub: "#b6e7c9", canvas: "#f6faf8", mark: "#f0ee67" };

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
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={stackLogoDataUri("reverse")} width={76} height={76} />
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -0.5 }}>ERP Biz Apps</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 920, display: "flex", flexWrap: "wrap" }}>
            <span>Business Central, Salesforce,&nbsp;</span>
            <span style={{ background: C.mark, color: C.bg, padding: "0 10px" }}>and the AI inside them.</span>
          </div>
          <div style={{ fontSize: 28, color: C.sub, marginTop: 28 }}>
            Consulting, implementation and AI agents · erpbizapps.com
          </div>
        </div>
      </div>
    ),
    size
  );
}
