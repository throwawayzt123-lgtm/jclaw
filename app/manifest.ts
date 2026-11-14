import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jay-Cee Law Chamber",
    short_name: "Jay-Cee Law",
    description: "Litigation and ADR law chamber in DHA Phase 6, Lahore.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#54161A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
