import { Section } from "@/components/section";
import { getProfile } from "@/data/localize";
import { fill, num, ui } from "@/data/ui";
import type { Locale, ResolvedProfile } from "@/data/types";
import { cn } from "@/lib/utils";

type Position = ResolvedProfile["experience"][number];

export function Experience({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  const endYear = p.careerStartYear + p.experienceYears;

  const period = (position: Position) => `${num(position.start, locale)} – ${position.end === null ? t.present : num(position.end, locale)}`;
  const duration = (position: Position) => {
    const years = (position.end ?? endYear) - position.start;
    const template = position.end === null ? t.yearsPlus : years === 1 ? t.yearsOne : t.years;
    return fill(template, { n: num(years, locale) });
  };

  return (
    <Section
      id="experience"
      title={fill(t.experienceTitle, { n: num(p.experienceYears, locale) })}
      note={p.isSampleData ? t.experienceNote : undefined}
    >
      <ol>
        {p.experience.map((position) => (
          <li key={position.start} className="group grid gap-x-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <div className="hidden pt-0.5 sm:block">
              <p className="tabular-nums text-ink">{period(position)}</p>
              <p className="mt-1 text-sm text-muted">{duration(position)}</p>
            </div>
            <div className="relative border-s border-line pb-10 ps-7 group-last:pb-0">
              <span
                aria-hidden
                className={cn(
                  "absolute -start-[6.5px] top-1.5 size-3 rounded-full border-2 border-accent bg-background transition-colors group-hover:bg-accent",
                  position.end === null && "bg-accent",
                )}
              />
              <p className="mb-2 text-sm tabular-nums text-muted sm:hidden">
                {period(position)} ({duration(position)})
              </p>
              <h3 className="text-xl leading-snug sm:text-2xl">{position.role}</h3>
              <p className="mt-1 font-semibold text-accent">{position.workplace}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">{position.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
