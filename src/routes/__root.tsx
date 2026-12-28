
import {
  QueryClient,
  QueryClientProvider,
  useQueryClient,
} from "@tanstack/react-query";

import {
  Outlet,
  Link,
  HeadContent,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import "../styles.css";

import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

// -----------------------------------------------------------------------------
// SEO Structured Data
// -----------------------------------------------------------------------------

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.mdservices.com.tr/#organization",
      name: "MD SERVICES",
      url: "https://www.mdservices.com.tr/",
      description:
        "MD SERVICES accompagne les étudiants internationaux dans leurs projets d'études en Turquie : choix des universités, admissions, programmes, frais de scolarité et démarches administratives.",
      knowsAbout: [
        "Études supérieures en Turquie",
        "Admissions universitaires",
        "Universités turques",
        "Frais de scolarité",
        "Bourses d'études",
        "Visa étudiant",
        "Documents d'admission",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.mdservices.com.tr/#website",
      url: "https://www.mdservices.com.tr/",
      name: "MD SERVICES",
      description:
        "Votre partenaire de confiance pour les opportunités éducatives en Turquie.",
      inLanguage: "fr",
      publisher: {
        "@id": "https://www.mdservices.com.tr/#organization",
      },
    },
  ],
};

// -----------------------------------------------------------------------------
// 404 Page
// -----------------------------------------------------------------------------

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page introuvable
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Error Page
// -----------------------------------------------------------------------------

function ErrorComponent({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  console.error(error);

  const router = useRouter();

  useEffect(() => {
  reportLovableError(
    error instanceof Error ? error : new Error(String(error)),
    {
      boundary: "tanstack_root_error_component",
    },
  );
}, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Cette page n'a pas pu se charger
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Une erreur est survenue. Réessayez ou revenez à l'accueil.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réessayer
          </button>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Root Route
// -----------------------------------------------------------------------------

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "MD SERVICES — Étudier en Türkiye",
      },
    ],
  }),

  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// -----------------------------------------------------------------------------
// Authentication Synchronization
// -----------------------------------------------------------------------------

function AuthSync() {
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (
        event !== "SIGNED_IN" &&
        event !== "SIGNED_OUT" &&
        event !== "USER_UPDATED"
      ) {
        return;
      }

      router.invalidate();

      if (event !== "SIGNED_OUT") {
        queryClient.invalidateQueries();
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [router, queryClient]);

  return null;
}

// -----------------------------------------------------------------------------
// Root Component
// -----------------------------------------------------------------------------

function RootComponent() {
  const context = Route.useRouteContext();

  const [fallbackClient] = useState(() => new QueryClient());

  const queryClient = context?.queryClient ?? fallbackClient;

  return (
    <RootDocument>
      <QueryClientProvider client={queryClient}>
        <AuthSync />

        <Outlet />

        <Toaster position="top-center" richColors />
      </QueryClientProvider>
    </RootDocument>
  );
}

// -----------------------------------------------------------------------------
// HTML Document Shell (TanStack Start)
// -----------------------------------------------------------------------------

function RootDocument({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />

        // Elfsight Website Translator | Untitled Website Translator //
<script src="https://elfsightcdn.com/platform.js" async></script>
<div className="elfsight-app-9c0e2806-d48e-40a8-9dfa-47f30cbf037c" data-elfsight-app-lazy></div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA),
          }}
        />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
