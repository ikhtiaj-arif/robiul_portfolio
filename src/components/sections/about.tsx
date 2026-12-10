import { Check } from "lucide-react";
import { Section } from "@/components/section";
import { getProfile } from "@/data/localize";
import { ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export function About({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  const [lead, ...rest] = p.biography;

  return (
    <Section id="about" title={t.aboutTitle} className="border-t border-line bg-surface">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-14">
        <div className="max-w-2xl space-y-5">
          <p className="font-serif text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted sm:text-lg">{paragraph}</p>
          ))}
        </div>
        <div className="border-t-2 border-accent pt-5 xl:self-start">
          <h3 className="text-lg">{t.howIWork}</h3>
          <ul className="mt-4 space-y-3">
            {p.commitments.map((item) => (
              <li key={item} className="flex gap-3 leading-snug text-muted">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
