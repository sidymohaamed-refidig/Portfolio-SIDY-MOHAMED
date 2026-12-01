"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "./container";
import { ButtonLink } from "../ui/button";

type HeaderProps = {
  homeHref?: string;
};

export function Header({ homeHref = "/" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale() as Locale;
  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();
  const navigationLinks = [
    { label: t("navigation.about"), href: "#a-propos" },
    { label: t("navigation.skills"), href: "#competences" },
    { label: t("navigation.projects"), href: "#projets" },
    { label: t("navigation.experience"), href: "#experiences" },
    { label: t("navigation.contact"), href: "#contact" },
  ];

  useEffect(() => {
    function closeMenuOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeMenuOnEscape);
    return () => window.removeEventListener("keydown", closeMenuOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function changeLocale(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
    closeMenu();
  }

  function renderLanguageSelector(className = "") {
    return (
      <div
        role="group"
        aria-label={t("languageSelectorLabel")}
        className={`flex min-h-11 items-center gap-1 ${className}`}
      >
        <button
          type="button"
          lang="fr"
          aria-label={t("switchToFrench")}
          aria-pressed={locale === "fr"}
          onClick={() => changeLocale("fr")}
          className={`min-h-11 rounded-md px-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
            locale === "fr"
              ? "text-primary underline underline-offset-4"
              : "text-text-secondary hover:text-primary"
          }`}
        >
          FR
        </button>
        <span aria-hidden="true" className="text-text-secondary">
          |
        </span>
        <button
          type="button"
          lang="en"
          aria-label={t("switchToEnglish")}
          aria-pressed={locale === "en"}
          onClick={() => changeLocale("en")}
          className={`min-h-11 rounded-md px-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
            locale === "en"
              ? "text-primary underline underline-offset-4"
              : "text-text-secondary hover:text-primary"
          }`}
        >
          EN
        </button>
      </div>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/20 bg-background">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href={homeHref}
          aria-label={t("homeLabel")}
          className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          onClick={closeMenu}
        >
          <Image
            src="/logo-seedy-couleur.svg"
            alt="SEEDY"
            width={1413}
            height={299}
            priority
            className="h-8 w-auto object-contain md:h-10"
          />
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <nav
            aria-label={t("navigationLabel")}
            className="flex items-center gap-1 lg:gap-2"
          >
            {navigationLinks.map((item) => (
              <ButtonLink key={item.href} href={item.href} variant="text">
                {item.label}
              </ButtonLink>
            ))}
          </nav>
          {renderLanguageSelector()}
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-primary transition-colors duration-200 hover:bg-primary/5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:hidden"
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="navigation-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={24} />
          ) : (
            <Menu aria-hidden="true" size={24} />
          )}
        </button>
      </Container>

      <nav
        id="navigation-mobile"
        aria-label={t("mobileNavigationLabel")}
        aria-hidden={!menuOpen}
        className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-primary/20 bg-background px-4 py-4 md:hidden`}
      >
        <ul className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 md:px-8">
          {navigationLinks.map((item) => (
            <li key={item.href}>
              <ButtonLink
                href={item.href}
                variant="text"
                className="w-full justify-start"
                onClick={closeMenu}
              >
                {item.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-4 flex max-w-[1200px] justify-center border-t border-primary/20 pt-3 md:hidden">
          {renderLanguageSelector()}
        </div>
      </nav>
    </header>
  );
}
