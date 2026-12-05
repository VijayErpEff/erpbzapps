import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* Hex literals: ImageResponse cannot read CSS variables. Values mirror
   --brand-600, --canvas and --mark from globals.css. */
export default function AppleIcon() {
  const bar = (top: number, width: number, height: number, color: string, opacity = 1) => (
    <div style={{ position: "absolute", left: 39, top, width, height, background: color, opacity, borderRadius: 3 }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, background: "#15633f", position: "relative", display: "flex" }}>
        {bar(42, 102, 15, "#f6faf8")}
        {bar(73, 62, 15, "#f6faf8", 0.72)}
        {bar(111, 102, 11, "#f0ee67")}
        {bar(134, 102, 11, "#f0ee67")}
      </div>
    ),
    size
  );
}
