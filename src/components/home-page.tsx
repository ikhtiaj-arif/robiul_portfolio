import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Credentials } from "@/components/sections/credentials";
import { Experience } from "@/components/sections/experience";
import { ExpertiseSection } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProfile } from "@/data/localize";
import { ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export function HomePage({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-white">
        {t.skip}
      </a>
      <span id="top" />
      <SiteHeader locale={locale} name={p.name} monogram={p.monogram} t={t} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero locale={locale} />
        <About locale={locale} />
        <Credentials locale={locale} />
        <Experience locale={locale} />
        <ExpertiseSection locale={locale} />
        <Contact locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
