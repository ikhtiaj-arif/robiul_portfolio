/** Interface wording in both languages. Placeholders such as {n} are filled by `fill`. */
import type { Locale } from "./types";

const bn = {
  htmlLang: "bn",
  ogLocale: "bn_BD",
  skip: "মূল অংশে যান",
  navMain: "প্রধান মেনু",
  navMobile: "মোবাইল মেনু",
  menu: "মেনু",
  openMenu: "মেনু খুলুন",
  closeMenu: "মেনু বন্ধ করুন",
  switchLabel: "English",
  switchAria: "Read this site in English",
  nav: { about: "পরিচিতি", credentials: "যোগ্যতা", experience: "অভিজ্ঞতা", contact: "যোগাযোগ" },
  contactShort: "যোগাযোগ",
  getInTouch: "যোগাযোগ করুন",
  viewCredentials: "যোগ্যতা দেখুন",
  yearsPlus: "{n}+ বছর",
  years: "{n} বছর",
  yearsOne: "{n} বছর",
  ofExperience: "পেশাগত অভিজ্ঞতা",
  careerAria: "{year} সাল থেকে {n}+ বছরের অভিজ্ঞতা। কর্মজীবন দেখুন।",
  today: "আজ",
  present: "বর্তমান",
  aboutTitle: "পরিচিতি",
  howIWork: "আমার কাজের ধরন",
  credentialsTitle: "পেশাগত যোগ্যতা",
  experienceTitle: "{n}+ বছরের অভিজ্ঞতা",
  expertiseTitle: "দক্ষতার ক্ষেত্র",
  contactTitle: "যোগাযোগ করুন",
  contactLead: "পেশাগত জিজ্ঞাসার জন্য বা কথা বলার সময় ঠিক করতে হোয়াটসঅ্যাপে বার্তা পাঠান, অথবা ইমেইল করুন।",
  visitingHours: "রোগী দেখার সময়",
  messageWhatsapp: "হোয়াটসঅ্যাপে বার্তা পাঠান",
  sendEmail: "ইমেইল পাঠান",
  phone: "ফোন",
  whatsapp: "হোয়াটসঅ্যাপ",
  email: "ইমেইল",
  location: "ঠিকানা",
  sendMessage: "বার্তা পাঠান",
  newTab: "(নতুন ট্যাবে খুলবে)",
  rights: "© {year} {name}। সর্বস্বত্ব সংরক্ষিত।",
  credit: "ওয়েবসাইট: ইখতিয়াজ",
  description: "{name}, {designation}। {n}+ বছরের পেশাগত অভিজ্ঞতা। যোগ্যতা, কর্মজীবন ও যোগাযোগের তথ্য দেখুন।",
};

const en: typeof bn = {
  htmlLang: "en",
  ogLocale: "en_US",
  skip: "Skip to content",
  navMain: "Main",
  navMobile: "Mobile",
  menu: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  switchLabel: "বাংলা",
  switchAria: "এই সাইটটি বাংলায় পড়ুন",
  nav: { about: "About", credentials: "Credentials", experience: "Experience", contact: "Contact" },
  contactShort: "Contact",
  getInTouch: "Get in Touch",
  viewCredentials: "View Credentials",
  yearsPlus: "{n}+ years",
  years: "{n} years",
  yearsOne: "{n} year",
  ofExperience: "of professional experience",
  careerAria: "{n}+ years of practice since {year}. View career history.",
  today: "Today",
  present: "Present",
  aboutTitle: "About",
  howIWork: "How I work",
  credentialsTitle: "Professional credentials",
  experienceTitle: "{n}+ years of experience",
  expertiseTitle: "Areas of expertise",
  contactTitle: "Get in touch",
  contactLead: "For professional enquiries or to arrange a conversation, message on WhatsApp or send an email.",
  visitingHours: "Visiting hours",
  messageWhatsapp: "Message on WhatsApp",
  sendEmail: "Send an Email",
  phone: "Phone",
  whatsapp: "WhatsApp",
  email: "Email",
  location: "Address",
  sendMessage: "Send a message",
  newTab: "(opens in a new tab)",
  rights: "© {year} {name}. All rights reserved.",
  credit: "Website by Ikhtiaj",
  description: "{name}, {designation} with {n}+ years of professional experience. View credentials, career history and contact details.",
};

export const ui: Record<Locale, typeof bn> = { bn, en };
export type UI = typeof bn;

/** Replace {placeholders} in a string. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** Numbers in the digits of the language (২০২৫ or 2025), without thousands separators. */
export function num(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en", { useGrouping: false }).format(value);
}
