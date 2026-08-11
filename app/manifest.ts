import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HBS Steel Solutions and Workshop",
    short_name: "HBS Steel",
    description:
      "Industrial steel engineering, fabrication, construction, and turnkey project solutions across Saudi Arabia and GCC.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f9fc",
    theme_color: "#12263a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
