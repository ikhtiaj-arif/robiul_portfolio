import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  // Crawling stays allowed so that the page-level "noindex" can be read while data is sample.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(!profile.isSampleData && { sitemap: new URL("/sitemap.xml", profile.siteUrl).href }),
  };
}
