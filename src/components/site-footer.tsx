import { cacheLife } from "next/cache";
import { getProfile } from "@/data/localize";
import { fill, num, ui } from "@/data/ui";
import type { Locale } from "@/data/types";
import { authorUrl, contactLinks } from "@/lib/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "inline-block py-1.5 underline-offset-4 hover:text-white hover:underline";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const year = await currentYear();
  const p = getProfile(locale);
  const t = ui[locale];
  const links = contactLinks(locale);
  const { phone, email, location } = p.contact;

  return (
    <footer className="bg-primary text-on-primary">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[2fr_1fr_1.5fr]">
        <div>
          <p className="font-serif text-2xl text-white">{p.name}</p>
          <p className="mt-2 max-w-xs leading-relaxed">{p.designation}</p>
        </div>
        <address className="not-italic md:col-span-2">
          <dl
            aria-label={t.contactShort}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 md:grid-cols-[1fr_1.5fr] md:gap-x-10"
          >
            <dt className="break-words py-1.5">{t.phone}</dt>
            <dd><a href={links.phone} className={linkClass}>{phone}</a></dd>
            <dt className="break-words py-1.5">{t.whatsapp}</dt>
            <dd><a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>{phone}</a></dd>
            <dt className="break-words py-1.5">{t.email}</dt>
            <dd><a href={links.email} className={`${linkClass} break-all`}>{email}</a></dd>
            <dt className="break-words py-1.5">{t.location}</dt>
            <dd className="break-words py-1.5">{location}</dd>
          </dl>
        </address>
      </div>
      <div className="container-page">
        <div className="flex flex-col gap-2 border-t border-white/20 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>{fill(t.rights, { year: num(year, locale), name: p.name })}</p>
          <p className="text-xs text-on-primary/80">
            <a
              href={authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              {t.credit}
              <span className="sr-only"> {t.newTab}</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
