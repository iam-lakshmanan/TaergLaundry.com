import type { MetadataRoute } from "next";
import { services, articles } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "about-us/",
    "services/",
    "blog/",
    "contact/",
    ...services.map((s) => s.slug + "/"),
    ...articles.map((a) => a.slug + "/"),
  ].map((route) => ({
    url: "https://taerglaundry.com/" + route,
    changeFrequency: route === "blog/" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
