
import { createFileRoute } from "@tanstack/react-router";

const SITE_URL = "https://www.mdservices.com.tr";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "À propos de MD SERVICES | Étudier en Turquie",
      },
      {
        name: "description",
        content:
          "Découvrez MD SERVICES, votre partenaire pour les études en Turquie. Nous accompagnons les étudiants dans leurs démarches universitaires, administratives et leur installation.",
      },
      {
        name: "author",
        content: "MD SERVICES",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:locale",
        content: "fr_FR",
      },
      {
        property: "og:site_name",
        content: "MD SERVICES",
      },
      {
        property: "og:url",
        content: `${SITE_URL}/about`,
      },
      {
        property: "og:title",
        content: "À propos de MD SERVICES",
      },
      {
        property: "og:description",
        content:
          "Votre partenaire de confiance pour accéder aux opportunités d'études en Turquie.",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "À propos de MD SERVICES",
      },
      {
        name: "twitter:description",
        content:
          "Nous accompagnons les étudiants dans leur projet d'études en Turquie.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: `${SITE_URL}/about`,
      },
    ],
  }),
  component: AboutComponent,
});

function AboutComponent() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-16">
      <h1 className="text-3xl font-bold md:text-4xl">
        À propos de MD SERVICES
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Votre partenaire de confiance pour accéder aux opportunités
        d'études en Turquie.
      </p>
    </main>
  );
}
