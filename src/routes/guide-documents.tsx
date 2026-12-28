
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Clock, MapPin, Upload } from "lucide-react";

import { getPublicDocumentGuides } from "@/lib/public-data.functions";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";

import { fr, type DocType } from "@/lib/domain";

const SITE_URL = "https://www.mdservices.com.tr";

export const Route = createFileRoute("/guide-documents")({
  loader: () => getPublicDocumentGuides(),

  head: () => ({
    meta: [
      {
        title: "Documents pour étudier en Turquie : Guide complet | MD SERVICES",
      },
      {
        name: "description",
        content:
          "Préparez vos documents pour étudier en Turquie : baccalauréat, Denklik, passeport, casier judiciaire, traductions et visa étudiant. Guide pratique pour les étudiants d'Afrique et d'ailleurs.",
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
        content: `${SITE_URL}/guide-documents`,
      },
      {
        property: "og:title",
        content: "Guide des documents pour étudier en Turquie",
      },
      {
        property: "og:description",
        content:
          "Découvrez les documents nécessaires pour votre admission universitaire et votre visa étudiant en Turquie, avec les démarches expliquées en français et en anglais.",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Documents pour étudier en Turquie | MD SERVICES",
      },
      {
        name: "twitter:description",
        content:
          "Baccalauréat, Denklik, traductions et visa : préparez votre dossier d'études en Turquie.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: `${SITE_URL}/guide-documents`,
      },
    ],
  }),

  component: GuidePage,
});

function GuidePage() {
  const data = Route.useLoaderData();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">
          Guide des documents
        </h1>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          Chaque pièce du dossier expliquée en français et/ou en anglais : à quoi elle sert,
          où l'obtenir en général, le délai moyen et les motifs
          de rejet les plus fréquents.
        </p>

        {data.length === 0 ? (
          <p className="mt-8 text-muted-foreground">
            Aucun document n'est disponible pour le moment.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((g) => (
              <Card key={g.id} className="flex flex-col shadow-card">
                <CardHeader className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">
                      {g.title_fr}
                    </CardTitle>

                    {g.is_required_for_visa && (
                      <Badge className="bg-warning-soft text-warning-foreground">
                        Requis visa
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {g.description_fr}
                  </p>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-3 text-sm">
                  <div>
                    <p className="font-semibold">Comment l'obtenir</p>
                    <p className="text-muted-foreground">
                      {g.acquisition_steps_fr}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <p className="text-muted-foreground">
                      {g.where_to_get_it_fr}
                    </p>
                  </div>

                  {g.common_rejections_fr && (
                    <div className="flex gap-2 rounded-lg bg-warning-soft p-3">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning-foreground" />
                      <p className="text-warning-foreground">
                        {g.common_rejections_fr}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="size-3.5" />
                      ~{g.estimated_days} jours
                    </span>

                    <Button size="sm" asChild>
                      <Link
                        to="/dashboard"
                        hash={`doc-${g.document_type}`}
                      >
                        <Upload className="size-4" />
                        Téléverser
                      </Link>
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Type : {fr.docType[g.document_type as DocType]}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <WhatsAppButton />
    </div>
  );
}
