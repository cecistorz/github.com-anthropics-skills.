import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "High Luxury Journal",
    short_name: "HLJ",
    description: "A daily chronicle of the extraordinary.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f3eb",
    theme_color: "#0c0c0d",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
