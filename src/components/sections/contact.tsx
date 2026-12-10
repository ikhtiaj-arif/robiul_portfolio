import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/data/localize";
import { ui } from "@/data/ui";
import type { Locale } from "@/data/types";
import { contactLinks } from "@/lib/site";

export function Contact({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  const links = contactLinks(locale);
  const { phone, email, location } = p.contact;

  const methods = [
    { label: t.phone, value: phone, href: links.phone, icon: Phone, external: false },
    { label: t.whatsapp, value: t.sendMessage, href: links.whatsapp, icon: MessageCircle, external: true },
    { label: t.email, value: email, href: links.email, icon: Mail, external: false },
    { label: t.location, value: location, href: links.map, icon: MapPin, external: true },
  ];

  return (
    <Section id="contact" title={t.contactTitle}>
      <p className="max-w-xl font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{t.contactLead}</p>
      <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
        <Button asChild size="lg">
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden />{t.messageWhatsapp}</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={links.email}><Mail aria-hidden />{t.sendEmail}</a>
        </Button>
      </div>
      <ul className="mt-12 border-t border-line">
        {methods.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label} className="border-b border-line">
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center gap-4 py-5 transition-colors hover:bg-tint/50 sm:px-3"
            >
              <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-accent" />
              <span className="grid min-w-0 flex-1 gap-0.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center">
                <span className="text-sm text-muted">{label}</span>
                <span className="break-words font-semibold text-primary">{value}</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              {external && <span className="sr-only">{t.newTab}</span>}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-10 border-t border-line pt-6">
        <h3 className="text-lg">{t.visitingHours}</h3>
        <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-2">
          {p.visitingHours.map(({ label, time }) => (
            <div key={label} className="flex gap-2">
              <dt className="text-muted">{label}:</dt>
              <dd className="font-semibold tabular-nums text-primary">{time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
