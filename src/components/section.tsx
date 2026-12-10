import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  note?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Heading in a left column on wide screens, content on the right. */
export function Section({ id, title, note, className, children }: SectionProps) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={cn("py-16 outline-none sm:py-20 lg:py-28", className)}>
      <div className="container-page grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className="text-3xl leading-tight sm:text-4xl">{title}</h2>
          {note && <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">{note}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
