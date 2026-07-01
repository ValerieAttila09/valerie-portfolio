import { ArrowUpRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ensureI18n } from "@/i18n/react";
import type { Lang } from "@/i18n/config";
import { Button } from "@/components/ui/button";

type HeaderProps = {
  lang: Lang;
  path: string;
};

export function Header({ lang, path }: HeaderProps) {
  ensureI18n(lang);
  const { t } = useTranslation();
  const currentSlug = path.replace(/^\/(en|id)\/?/, "").replace(/\/$/, "");

  const nav = useMemo(
    () => [
      { href: `/${lang}/`, label: t("nav.home") },
      { href: `/${lang}/works/`, label: t("nav.works") },
      { href: `/${lang}/about/`, label: t("nav.about") },
      { href: `/${lang}/#experiences`, label: t("sections.experiences") },
      { href: `/${lang}/#contact`, label: t("nav.contact") }
    ],
    [lang, t]
  );

  const switchLang = lang === "en" ? "id" : "en";
  const switchPath = `/${switchLang}/${currentSlug ? `${currentSlug}/` : ""}`;

  return (
    <header className="sticky top-0 z-40 border-b border-foreground bg-background/90 backdrop-blur">
      <div className="container editorial-grid min-h-16 items-center py-3">
        <a
          data-nav-brand
          className="col-span-1 font-serif text-2xl font-bold leading-none opacity-0"
          href={`/${lang}/`}
          aria-label="Ari Wibowo home"
        >
          AW
        </a>
        <nav className="col-span-1 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] md:col-span-2">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="col-span-1 flex justify-start md:justify-end">
          <Button asChild variant="outline" size="sm">
            <a href={switchPath} hrefLang={switchLang} aria-label={`Switch language to ${switchLang}`}>
              {switchLang.toUpperCase()}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
