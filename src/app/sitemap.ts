import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { paths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, profile.siteUrl).href;
  const languages = { bn: url(paths.bn), en: url(paths.en) };
  return [
    { url: url(paths.bn), alternates: { languages } },
    { url: url(paths.en), alternates: { languages } },
  ];
}
