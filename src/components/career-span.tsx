import type { Locale, ResolvedProfile } from "@/data/types";
import { fill, num, ui } from "@/data/ui";

/** The whole career drawn to scale: each segment's width is its length in years. */
export function CareerSpan({ locale, p }: { locale: Locale; p: ResolvedProfile }) {
  const t = ui[locale];
  const endYear = p.careerStartYear + p.experienceYears;
  const chronological = [...p.experience].sort((a, b) => a.start - b.start);

  return (
    <a
      href="#experience"
      className="group block rounded-md"
      aria-label={fill(t.careerAria, { n: num(p.experienceYears, locale), year: num(p.careerStartYear, locale) })}
    >
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-serif text-3xl text-primary sm:text-4xl">{fill(t.yearsPlus, { n: num(p.experienceYears, locale) })}</span>
        <span className="text-muted">{t.ofExperience}</span>
      </p>
      <span aria-hidden className="career-bar mt-5 flex h-2.5 gap-1">
        {chronological.map((position, index) => (
          <span
            key={position.start}
            className="rounded-sm transition-opacity group-hover:opacity-80"
            style={{
              flexGrow: (position.end ?? endYear) - position.start,
              flexBasis: 0,
              backgroundColor: `color-mix(in srgb, var(--color-primary) ${40 + (60 * index) / Math.max(chronological.length - 1, 1)}%, var(--color-tint))`,
            }}
          />
        ))}
      </span>
      <span aria-hidden className="mt-2 flex gap-1 text-xs tabular-nums text-muted sm:text-sm">
        {chronological.map((position, index) => (
          <span key={position.start} className="flex justify-between" style={{ flexGrow: (position.end ?? endYear) - position.start, flexBasis: 0 }}>
            <span>{num(position.start, locale)}</span>
            {index === chronological.length - 1 && <span>{t.today}</span>}
          </span>
        ))}
      </span>
    </a>
  );
}
