import type { MetadataRoute } from "next";
import { insights } from "@/data/insights";

const routes = ["", "/about", "/services", "/industries", "/products", "/case-studies", "/insights", "/contact", "/book", "/proposal-request"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map((route) => ({
    url: `https://bwebsolutions.com${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.7,
  }));

  const insightRoutes = insights.map((insight) => ({
    url: `https://bwebsolutions.com/insights/${insight.slug}`,
    lastModified: new Date(insight.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...insightRoutes];
}
