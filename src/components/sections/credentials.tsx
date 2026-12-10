import { Section } from "@/components/section";
import { getProfile } from "@/data/localize";
import { ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export function Credentials({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  return (
    <Section id="credentials" title={t.credentialsTitle} className="bg-primary text-white [&_h2]:text-white">
      <dl className="grid gap-4 md:grid-cols-2">
        {p.registrations.map((registration) => (
          <div key={registration.number} className="rounded-xl bg-background p-6 text-ink">
            <dt className="text-sm text-muted">{registration.title}</dt>
            <dd className="mt-3 break-words font-serif text-xl tabular-nums text-primary sm:text-2xl">{registration.number}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
