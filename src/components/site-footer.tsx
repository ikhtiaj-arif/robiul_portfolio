import { cacheLife } from "next/cache";
import { getProfile } from "@/data/localize";
import { fill, num, ui } from "@/data/ui";
import type { Locale } from "@/data/types";
import { contactLinks, navIds } from "@/lib/site";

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
        <nav aria-label={t.navFooter}>
          <ul>
            {navIds.map((id) => (
              <li key={id}><a href={`#${id}`} className={linkClass}>{t.nav[id]}</a></li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <ul>
            <li><a href={links.phone} className={linkClass}>{phone}</a></li>
            <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>{t.whatsapp}</a></li>
            <li><a href={links.email} className={`${linkClass} break-all`}>{email}</a></li>
            <li className="py-1.5">{location}</li>
          </ul>
        </address>
      </div>
      <div className="container-page">
        <div className="flex flex-col gap-2 border-t border-white/20 py-6 text-sm md:flex-row md:justify-between">
          <p>{fill(t.rights, { year: num(year, locale), name: p.name })}</p>
          {p.isSampleData && <p>{t.demoSite}</p>}
        </div>
      </div>
    </footer>
  );
}
