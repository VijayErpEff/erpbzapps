import { ImageResponse } from "next/og";
import { stackLogoDataUri } from "@/lib/stack-logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* Hex literal: ImageResponse cannot read CSS variables. Mirrors --canvas in globals.css. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, background: "#f6faf8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={stackLogoDataUri("color")} width={150} height={150} />
      </div>
    ),
    size
  );
}
