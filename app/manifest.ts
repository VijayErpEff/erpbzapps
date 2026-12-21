import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ERP Biz Apps",
    short_name: "ERP Biz Apps",
    description: "Business Central and Salesforce implementation, integration and apps.",
    start_url: "/",
    display: "browser",
    background_color: "#f6faf8",
    theme_color: "#15633f",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
