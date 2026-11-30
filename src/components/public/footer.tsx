import Image from "next/image";
import {
  BriefcaseBusiness,
  Camera,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Container } from "./container";

const contactLinks = [
  {
    label: "Instagram (lien temporaire)",
    href: "https://example.com/instagram",
    Icon: Camera,
  },
  {
    label: "LinkedIn (lien temporaire)",
    href: "https://example.com/linkedin",
    Icon: BriefcaseBusiness,
  },
  {
    label: "WhatsApp (lien temporaire)",
    href: "https://example.com/whatsapp",
    Icon: MessageCircle,
  },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <Container className="grid gap-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center">
        <div className="flex flex-col items-start gap-4">
          <Image
            src="/logo-seedy-blanc.svg"
            alt="SEEDY"
            width={1413}
            height={299}
            className="h-8 w-auto object-contain md:h-10"
          />
          <p className="max-w-prose text-sm leading-6">
            Je reste disponible pour échanger autour de vos projets.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <h2 className="text-xl font-bold leading-[1.2]">
            Me contacter
          </h2>
          <a
            href="mailto:contact@example.com"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <Mail aria-hidden="true" size={20} />
            contact@example.com
          </a>
          <ul className="flex flex-wrap gap-2">
            {contactLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <Icon aria-hidden="true" size={20} />
                  <span className="text-sm">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
