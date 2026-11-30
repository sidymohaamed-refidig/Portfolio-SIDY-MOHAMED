"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "./container";
import { ButtonLink } from "../ui/button";

const navigationLinks = [
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Expériences", href: "#experiences" },
  { label: "Contact", href: "#contact" },
];

type HeaderProps = {
  homeHref?: string;
};

export function Header({ homeHref = "/" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/20 bg-background">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href={homeHref}
          aria-label="Revenir à l’accueil"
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

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex lg:gap-2"
        >
          {navigationLinks.map((item) => (
            <ButtonLink key={item.href} href={item.href} variant="text">
              {item.label}
            </ButtonLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-primary transition-colors duration-200 hover:bg-primary/5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:hidden"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
        aria-label="Navigation mobile"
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
      </nav>
    </header>
  );
}
