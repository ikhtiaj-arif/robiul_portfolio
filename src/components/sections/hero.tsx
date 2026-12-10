import { ArrowDown, Mail } from "lucide-react";
import { CareerSpan } from "@/components/career-span";
import { Portrait } from "@/components/portrait";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/data/localize";
import { fill, ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export function Hero({ locale }: { locale: Locale }) {
  const p = getProfile(locale);
  const t = ui[locale];
  return (
    <section aria-labelledby="hero-title" className="container-page grid gap-x-16 gap-y-10 py-10 sm:py-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-x-10 lg:gap-x-16 lg:py-20">
      <div className="min-w-0">
        <h1 id="hero-title" className="text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] leading-[1.08] tracking-[-0.015em] text-balance">
          {p.name}
        </h1>
        <p className="mt-4 max-w-xl font-serif text-lg leading-snug text-accent sm:text-2xl">{p.designation}</p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{p.introduction}</p>
        <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
          <Button asChild size="lg">
            <a href="#contact"><Mail aria-hidden />{t.getInTouch}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#credentials">{t.viewCredentials}<ArrowDown aria-hidden /></a>
          </Button>
        </div>
        <div className="mt-10 max-w-xl lg:mt-14">
          <CareerSpan locale={locale} p={p} />
        </div>
      </div>

      <figure className="mx-auto w-full max-w-[27.5rem] md:mr-0">
        <Portrait portrait={p.portrait} monogram={p.monogram} />
        {p.isSampleData && (
          <figcaption className="mt-3 text-xs text-muted">{fill(t.samplePortrait, { credit: p.portrait.credit })}</figcaption>
        )}
      </figure>
    </section>
  );
}
