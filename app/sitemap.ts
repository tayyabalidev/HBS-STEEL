import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const routes = [
  "/",
  "/about",
  "/services",
  "/steel-supply",
  "/fabrication",
  "/laser-cutting",
  "/cnc-bending",
  "/structural-steel",
  "/industrial-construction",
  "/peb-buildings",
  "/installation",
  "/building-steel-works",
  "/surface-finishing",
  "/used-machinery",
  "/turnkey-projects",
  "/industries",
  "/projects",
  "/quality-hse",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
