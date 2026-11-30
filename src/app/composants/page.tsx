import type { Metadata } from "next";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/public/container";
import { Footer } from "@/components/public/footer";
import { Header } from "@/components/public/header";
import { ProjectCard } from "@/components/public/project-card";

export const metadata: Metadata = {
  title: "Aperçu des composants | Portfolio",
  description: "Page temporaire de validation des composants du portfolio.",
};

export default function ComponentsPreviewPage() {
  return (
    <>
      <Header homeHref="/composants" />
      <main className="pb-16 pt-24 md:pt-28">
        <Container>
          <div className="space-y-4">
            <p className="text-sm font-medium text-primary">
              Page temporaire de validation
            </p>
            <h1 className="text-primary">Mes composants de base</h1>
            <p className="max-w-prose text-text-secondary">
              Je vérifie ici les composants avant de créer les pages du
              portfolio. Ce contenu de démonstration ne constitue pas une
              section du portfolio.
            </p>
          </div>

          <div className="mt-16 space-y-16 lg:mt-24 lg:space-y-24">
            <div className="space-y-4">
              <h2 className="text-primary">Conteneur</h2>
              <div className="rounded-xl border border-primary bg-surface p-6">
                <p className="max-w-prose text-text-secondary">
                  Je limite la largeur du contenu à 1200 px et adapte les
                  marges aux écrans mobile, tablette et ordinateur.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-primary">Boutons</h2>
              <div className="flex flex-wrap items-center gap-4">
                <Button>Principal</Button>
                <Button variant="secondary">Secondaire</Button>
                <ButtonLink href="#carte-projet" variant="text">
                  Lien texte
                </ButtonLink>
                <Button disabled>Indisponible</Button>
              </div>
            </div>

            <div id="carte-projet" className="space-y-4">
              <h2 className="text-primary">Carte de projet</h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ProjectCard
                  title="Projet temporaire"
                  description="Je présente ici une carte de démonstration, à remplacer par un projet et un visuel personnel."
                  technologies={["Next.js", "TypeScript", "Tailwind CSS"]}
                  imageAlt="Emplacement temporaire du visuel personnel du projet"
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
