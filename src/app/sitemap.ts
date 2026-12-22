import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Only routes rendered by the app belong here. Anything under public/ — the
// unlisted /bkk app in particular — is deliberately absent and must stay so.
const routes = ["", "/work", "/built", "/away", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "yearly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
