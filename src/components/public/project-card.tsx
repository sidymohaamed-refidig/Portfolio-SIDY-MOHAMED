import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "../ui/button";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  imageAlt: string;
  imageUrl?: string;
  demoHref: string;
  codeHref: string;
};

export function ProjectCard({
  title,
  description,
  technologies,
  imageAlt,
  imageUrl,
  demoHref,
  codeHref,
}: ProjectCardProps) {
  const t = useTranslations("ProjectCard");

  return (
    <article className="overflow-hidden rounded-xl bg-background shadow-sm ring-1 ring-primary/10">
      <div className="relative aspect-video overflow-hidden bg-surface">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={imageAlt}
            className="flex h-full flex-col items-center justify-center gap-2 text-primary"
          >
            <ImageIcon aria-hidden="true" size={32} />
            <span className="text-sm font-medium">
              {t("imagePlaceholder")}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 p-6">
        <h3 className="text-primary">{title}</h3>
        <p className="line-clamp-2 text-text-secondary">{description}</p>

        <ul
          aria-label={t("technologiesLabel")}
          className="flex flex-wrap gap-2"
        >
          {technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-primary px-2 py-2 text-sm font-medium text-primary"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink
            href={demoHref}
            variant="text"
            target="_blank"
            rel="noreferrer"
          >
            {t("demoLink")}
          </ButtonLink>
          <ButtonLink
            href={codeHref}
            variant="text"
            target="_blank"
            rel="noreferrer"
          >
            {t("codeLink")}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
