import { getProfile } from "@/data/localize";
import { profile } from "@/data/profile";
import { fill, num, ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export const navIds = ["about", "credentials", "experience", "contact"] as const;

export const paths: Record<Locale, string> = { bn: "/", en: "/en" };
export const otherLocale = (locale: Locale): Locale => (locale === "bn" ? "en" : "bn");
export const authorUrl = "https://ikhtiaj-arif.vercel.app/";

export function contactLinks(locale: Locale) {
  const { phone, whatsapp, whatsappMessage, email, location } = getProfile(locale).contact;
  return {
    phone: `tel:${phone.replace(/[^+\d]/g, "")}`,
    whatsapp: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
    email: `mailto:${email}`,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
  };
}

export function siteText(locale: Locale) {
  const p = getProfile(locale);
  return {
    title: `${p.name} | ${p.designation}`,
    description: fill(ui[locale].description, { name: p.name, designation: p.designation, n: num(profile.experienceYears, locale) }),
  };
}
