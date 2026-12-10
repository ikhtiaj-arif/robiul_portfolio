import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import type { Locale } from "@/data/types";
import { bengaliSans, bengaliSerif, latinSans, latinSerif } from "@/lib/fonts";
import { paths, siteText } from "@/lib/site";
import "@/app/globals.css";

export const viewport: Viewport = { themeColor: "#103f43" };

export function makeMetadata(locale: Locale): Metadata {
  const { title, description } = siteText(locale);
  const other = locale === "bn" ? "en" : "bn";
  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { bn: paths.bn, en: paths.en, "x-default": paths.bn },
    },
    openGraph: {
      type: "profile",
      url: paths[locale],
      siteName: profile.name[locale],
      title,
      description,
      locale: ui[locale].ogLocale,
      alternateLocale: ui[other].ogLocale,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: profile.isSampleData ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/** Each language is its own root layout, so <html lang> is correct in the first byte of HTML. */
export function makeRootLayout(locale: Locale) {
  // Bangla pages also load the Latin fonts (numbers, e-mail, registration numbers).
  const fonts = locale === "bn" ? [latinSerif, latinSans, bengaliSerif, bengaliSans] : [latinSerif, latinSans];
  const className = `${fonts.map((font) => font.variable).join(" ")} antialiased`;

  return function RootLayout({ children }: { children: ReactNode }) {
    return (
      <html lang={ui[locale].htmlLang} data-scroll-behavior="smooth" className={className}>
        <body>{children}</body>
      </html>
    );
  };
}
