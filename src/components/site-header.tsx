"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Locale } from "@/data/types";
import type { UI } from "@/data/ui";
import { navIds, otherLocale, paths } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Id of the section currently under the header, or "" while on the hero. */
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = "";
      for (const id of navIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atEnd ? navIds[navIds.length - 1] : current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

interface SiteHeaderProps {
  locale: Locale;
  name: string;
  monogram: string;
  t: UI;
}

export function SiteHeader({ locale, name, monogram, t }: SiteHeaderProps) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const target = useRef<string | null>(null);
  const other = otherLocale(locale);

  /** Close the menu first; the scroll happens once the page is unlocked (see onCloseAutoFocus). */
  const goTo = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    target.current = id;
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur-sm">
      <div className="container-page flex h-18 items-center justify-between gap-3">
        <a href="#top" className="flex min-w-0 items-center gap-3 rounded-md">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-md bg-primary font-serif text-sm text-primary-foreground">
            {monogram}
          </span>
          <span className="truncate font-serif text-[1.05rem] text-primary">{name}</span>
        </a>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <nav aria-label={t.navMain} className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7">
              {navIds.slice(0, -1).map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="nav-link py-2 text-[0.95rem] text-muted transition-colors hover:text-primary aria-[current]:text-primary"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild className={cn(active === "contact" && "bg-primary-hover")}>
              <a href="#contact" aria-current={active === "contact" ? "location" : undefined}>{t.contactShort}</a>
            </Button>
          </nav>

          {/* Separate page per language: keep the reader on the same section. */}
          <a
            href={`${paths[other]}${active ? `#${active}` : ""}`}
            lang={other}
            hrefLang={other}
            aria-label={t.switchAria}
            className="grid h-11 min-w-11 place-items-center rounded-md border border-line px-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/5"
          >
            {t.switchLabel}
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="!size-6" aria-hidden />
                <span className="sr-only">{t.openMenu}</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              closeLabel={t.closeMenu}
              onCloseAutoFocus={(event) => {
                const id = target.current;
                if (!id) return;
                // A link was chosen: go to that section instead of returning focus to the menu button.
                event.preventDefault();
                target.current = null;
                const section = document.getElementById(id);
                history.pushState(null, "", `#${id}`);
                section?.focus({ preventScroll: true });
                section?.scrollIntoView();
              }}
            >
              <SheetTitle className="mt-1 font-serif text-lg text-primary">{t.menu}</SheetTitle>
              <nav aria-label={t.navMobile} className="mt-8">
                <ul className="divide-y divide-line border-y border-line">
                  {navIds.map((id) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={(event) => goTo(event, id)}
                        aria-current={active === id ? "location" : undefined}
                        className="block py-4 font-serif text-2xl text-ink aria-[current]:text-accent"
                      >
                        {t.nav[id]}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button asChild size="lg" className="mt-8">
                <a href="#contact" onClick={(event) => goTo(event, "contact")}>{t.getInTouch}</a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
