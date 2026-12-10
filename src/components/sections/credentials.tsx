import { Section } from "@/components/section";
import { getProfile } from "@/data/localize";
import { num, ui } from "@/data/ui";
import type { Locale, ResolvedProfile } from "@/data/types";

function CredentialList({ title, items, locale }: { title: string; items: ResolvedProfile["qualifications"]; locale: Locale }) {
  return (
    <div>
      <h3 className="text-xl text-white">{title}</h3>
      <ul className="mt-4 border-t border-white/20">
        {items.map((item) => (
          <li key={item.title} className="grid gap-x-6 gap-y-1 border-b border-white/20 py-5 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-on-primary">{item.institution}</p>
            </div>
            <p className="tabular-nums text-on-primary">{num(item.year, locale)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Credentials({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  return (
    <Section id="credentials" title={t.credentialsTitle} className="bg-primary text-white [&_h2]:text-white">
      {p.isSampleData && (
        <p role="note" className="mb-8 rounded-md border border-dashed border-notice/70 px-4 py-3 text-sm leading-relaxed text-notice">
          {t.credentialsNotice}
        </p>
      )}
      <div className="space-y-12">
        <dl className="grid gap-4 md:grid-cols-2">
          {p.registrations.map((registration) => (
            <div key={registration.number} className="rounded-xl bg-background p-6 text-ink">
              <dt className="text-sm text-muted">{registration.title}</dt>
              <dd className="mt-3 break-words font-serif text-xl tabular-nums text-primary sm:text-2xl">{registration.number}</dd>
              <dd className="mt-2 text-sm text-muted">{registration.authority}</dd>
            </div>
          ))}
        </dl>
        <CredentialList title={t.education} items={p.qualifications} locale={locale} />
        <CredentialList title={t.certifications} items={p.certifications} locale={locale} />
      </div>
    </Section>
  );
}
