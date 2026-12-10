import { HeartPulse, Pill, ShieldPlus, Stethoscope, type LucideIcon } from "lucide-react";
import { Section } from "@/components/section";
import { getProfile } from "@/data/localize";
import { ui } from "@/data/ui";
import type { ExpertiseIcon, Locale } from "@/data/types";

const icons: Record<ExpertiseIcon, LucideIcon> = {
  consultation: Stethoscope,
  medicines: Pill,
  longTerm: HeartPulse,
  education: ShieldPlus,
};

export function ExpertiseSection({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  return (
    <Section
      id="expertise"
      title={t.expertiseTitle}
      note={p.isSampleData ? t.expertiseNote : undefined}
      className="border-t border-line bg-surface"
    >
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {p.expertise.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title} className="flex gap-4 sm:block">
              <Icon aria-hidden strokeWidth={1.5} className="size-7 shrink-0 text-accent" />
              <div>
                <h3 className="text-xl leading-snug sm:mt-4">{item.title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
