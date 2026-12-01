import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/public/container";
import { Footer } from "@/components/public/footer";
import { Header } from "@/components/public/header";
import { ProjectCard } from "@/components/public/project-card";

type ComponentsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ComponentsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "ComponentsPreview",
  });

  return {
    title: t("metadataTitle"),
    description: t("metadataDescription"),
  };
}

export default function ComponentsPreviewPage() {
  const t = useTranslations("ComponentsPreview");

  return (
    <>
      <Header homeHref="/composants" />
      <main className="pb-16 pt-24 md:pt-28">
        <Container>
          <div className="space-y-4">
            <p className="text-sm font-medium text-primary">{t("eyebrow")}</p>
            <h1 className="text-primary">{t("heading")}</h1>
            <p className="max-w-prose text-text-secondary">{t("intro")}</p>
          </div>

          <div className="mt-16 space-y-16 lg:mt-24 lg:space-y-24">
            <div className="space-y-4">
              <h2 className="text-primary">{t("containerTitle")}</h2>
              <div className="rounded-xl border border-primary bg-surface p-6">
                <p className="max-w-prose text-text-secondary">
                  {t("containerDescription")}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-primary">{t("buttonsTitle")}</h2>
              <div className="flex flex-wrap items-center gap-4">
                <Button>{t("primaryButton")}</Button>
                <Button variant="secondary">{t("secondaryButton")}</Button>
                <ButtonLink href="#carte-projet" variant="text">
                  {t("textLink")}
                </ButtonLink>
                <Button disabled>{t("disabledButton")}</Button>
              </div>
            </div>

            <div id="carte-projet" className="space-y-4">
              <h2 className="text-primary">{t("projectCardTitle")}</h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ProjectCard
                  title={t("projectTitle")}
                  description={t("projectDescription")}
                  technologies={["Next.js", "TypeScript", "Tailwind CSS"]}
                  imageAlt={t("projectImageAlt")}
                  demoHref="https://example.com/demo"
                  codeHref="https://example.com/code"
                />
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
