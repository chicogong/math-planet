import type { MetadataRoute } from "next";

const baseUrl = "https://math.aimake.cc";

const routes = [
  "/",
  "/games/make-10",
  "/games/meteor-math",
  "/games/shape-puzzle",
  "/games/logic-pattern",
  "/games/life-market",
  "/parents",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
